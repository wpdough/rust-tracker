# External data sources: Steam Web API + BattleMetrics

Reference for what data is actually available from each API, confirmed by live testing against
the real BattleMetrics API on 2026-08-02 (not just docs — their docs are incomplete/stale in
places). See [ARCHITECTURE.md](./ARCHITECTURE.md) for the decision this informed.

## Steam Web API

Auth: a free Steam Web API key (`key` query param). No subscription required.

Confirmed live on 2026-08-02 against real, currently-active Rust players sourced from the public
member list of a large Rust community Steam group (`steamcommunity.com/groups/<name>/memberslistxml/?xml=1`
— public, no auth needed, a reusable trick for finding real test accounts. Rustoria was used here).

### `ISteamUser/GetPlayerSummaries`
Input: `steamids` (up to 100, comma-delimited).

Fields actually observed, from a public profile actively playing Rust:
```json
{
  "steamid": "76561198806121490",
  "communityvisibilitystate": 3,
  "profilestate": 1,
  "personaname": "α.beam",
  "commentpermission": 1,
  "profileurl": "https://steamcommunity.com/profiles/76561198806121490/",
  "avatar": "...", "avatarmedium": "...", "avatarfull": "...", "avatarhash": "...",
  "personastate": 1,
  "realname": "beam.fr",
  "primaryclanid": "103582791462576398",
  "timecreated": 1516023085,
  "personastateflags": 0,
  "gameserverip": "195.60.166.23:28010",
  "gameserversteamid": "90290152241094656",
  "gameextrainfo": "Rust",
  "gameid": "252490",
  "loccountrycode": "FR",
  "locstatecode": "A6",
  "loccityid": 15656
}
```
`communityvisibilitystate` is `1` private, `3` public (a private test profile we hit earlier
returned `2`, and notably omitted `lastlogoff`, `timecreated`, `realname`, `loccountrycode`
entirely rather than returning them null — **fields are omitted based on visibility, not just
nulled**, so code must not assume a field's presence). `personastate` `1` = online.

**`gameserverip` is confirmed populated for a real live Rust session** — this is the field the
whole BattleMetrics-matching strategy depends on, and it works. `gameserversteamid` also appears —
a SteamID for the *server itself*, which could be a second, possibly more reliable join key to
check against BattleMetrics server records (worth testing whether BM exposes this).

### `ISteamUser/GetPlayerBans`
Confirmed fields: `SteamId`, `CommunityBanned`, `VACBanned`, `NumberOfVACBans`,
`DaysSinceLastBan`, `NumberOfGameBans`, `EconomyBan`.

### `IPlayerService/GetOwnedGames` (filtered to `appid=252490`, Rust)
Confirmed fields: `appid`, `name`, `playtime_2weeks`, `playtime_forever` (minutes),
`img_icon_url`, `has_community_visible_stats`, `content_descriptorids`. **Conditionally present**
(seen on one real account, absent on another with no obvious cause) — don't assume any of these
are always there: `playtime_windows_forever`, `playtime_mac_forever`, `playtime_linux_forever`,
`playtime_deck_forever`, `playtime_disconnected`, `rtime_last_played` (unix timestamp of last
session). Code must treat all of these as optional.

**Important:** `has_community_visible_stats: true` does **not** guarantee
`GetUserStatsForGame` will succeed for that account — confirmed one real account with
`has_community_visible_stats: true` still got a bare `400` from `GetUserStatsForGame`. Steam has a
separate, more granular "Game details" privacy toggle (under profile privacy settings) gating the
stats endpoint specifically, independent of overall profile visibility and independent of this
flag. Handle this as an expected, common failure mode, not an error condition.

**Gap:** playtime here is Steam-wide "process running" time, not per-server.

### `ISteamUserStats/GetUserStatsForGame` + `GetSchemaForGame` (appid 252490)

**Correction to an earlier version of this doc: Rust *does* publish detailed per-player combat
and progression stats via Steam.** Confirmed live against the same real player (`α.beam`, who has
`has_community_visible_stats: true`) — 150 stats and 102 achievements are defined for Rust.
Requires the target profile to have public/visible stats; behavior for private stats is untested
but likely a 4xx or empty response.

Most relevant stats for a lookup page, with real observed values:
```json
{"name":"kill_player","value":12486},      // displayName "Murders" — PvP kills
{"name":"deaths","value":11226},           // ALL-CAUSE deaths — see caveat below
{"name":"headshots","value":31894},
{"name":"wounded","value":6029}, {"name":"wounded_assisted","value":588}, {"name":"wounded_healed","value":480},
{"name":"bullet_hit_player","value":246174}, {"name":"bullet_fired","value":1176679},
{"name":"melee_strikes","value":385341},
{"name":"kill_scientist","value":1174},    // PvE, NPC scientists
{"name":"kill_bear","value":152}, {"name":"kill_boar","value":179}, {"name":"kill_wolf","value":106}, // animal kills
{"name":"harvest.wood","value":265098}, {"name":"harvest.stones","value":155815}, {"name":"harvest.cloth","value":133152}
```

**Caveat — no true PvP-only K/D:** `deaths` is all-cause (includes `death_suicide`, `death_fall`,
`death_selfinflicted`, animal deaths, environmental deaths — there's no separate "killed by
another player" counter in the schema). A displayed "K/D" would really be
`kill_player / deaths`, an approximation, not a strict player-vs-player ratio. Worth labeling
honestly on the page rather than implying precision we don't have.

**No raid stats** — confirmed nothing raid-related in the 150-stat schema, consistent with the
earlier finding that raid/base-wipe data isn't exposed anywhere via Steam; would need a
server-side plugin/RCON integration to get that, out of scope for a read-only tracker.

`GetSchemaForGame` also returns the 102 achievements (mostly early-game crafting/building
progression — `CONSTRUCT_BASE`, `KILL_SCIENTIST`, `GIDDY_UP`, etc.) with human-readable
`displayName`s, useful for a "milestones" section if we want one.

## BattleMetrics API

Auth: OAuth2 Bearer token (personal access token from their developer area), sent as
`Authorization: Bearer <token>`.

**Policy change (effective 2026-08, per their own announcement):** every request now requires an
authenticated token. The token's account must have either an active subscription (any paid tier —
Basic is $1/mo billed yearly, Premium $5/mo) or be a member of an RCON organization owned by an
active RCON-tier ($10/mo+) subscriber. We're running on the subscription tier, not RCON-org.

Rate limit (authenticated): 45 req/sec, 300 req/min, rolling window. Response headers
`X-Rate-Limit-Limit` / `X-Rate-Limit-Remaining`. Some individual endpoints may carry tighter
limits, noted per-endpoint in their docs.

### Confirmed working endpoints

**`GET /servers?filter[game]=rust&sort=-players`** — server list/search. Fields per server:
`id`, `name`, `address`, `ip`, `port`, `players`, `maxPlayers`, `rank`, `location` (lat/lng),
`status`, `details` (game-specific: map, wipe time, modded flags, tags, etc.).

**`GET /servers/{id}?include=player`** — full live roster in one call, no pagination needed (got
all 1,441 players on a populated server in a single response). Per player:
```json
{
  "id": "978303806",
  "attributes": {
    "name": "ALTF4",
    "private": false,
    "positiveMatch": true,
    "createdAt": "2021-01-09T15:31:37.306Z",
    "updatedAt": "2026-08-02T15:43:30.065Z"
  },
  "relationships": { "server": { "data": { "type": "server", "id": "6803740" } } },
  "meta": { "metadata": [{ "key": "firstTime", "value": false }] }
}
```
`id` is BattleMetrics' own internal player ID — **not a SteamID**. `name` is the current in-game
display name — this is our matching key (see strategy below).

**`POST /players/match`** — resolve identifiers to a BM player. Body:
```json
{"data":[{"type":"identifier","attributes":{"type":"steamID","identifier":"<steamid64>"}}]}
```
Returns 200 with `{"data":[]}` for a SteamID with no BM-tracked history — works, but we never got
a positive match in testing (only tried inactive/unverified SteamIDs). **Not validated with a
known-good SteamID + BM player pair yet.**

**`GET /players/{id}?include=identifier`** — player detail + identifier history. Fields:
`name`, `private`, `positiveMatch`, `createdAt`, `updatedAt`. Included identifiers only ever
came back as `type: "name"` (alias history) in every test — tried on a live online player, a
name-search result, and a nested `include=player.identifier` — **`type: "steamID"` never
appeared once**, regardless of query shape. `GET /players/{id}/relationships/identifiers`
returns 405 (not a valid direct route). A top-level `GET /identifiers` search also 405s.

**Conclusion: there is no way to pull a player's SteamID out of BattleMetrics via the API on a
subscription-tier token.** This looks like sensitive-identifier data gated behind an RCON-org
relationship to a server the player has actually used (unconfirmed, but consistent with their
announced two-tier access model). Plan around this as a hard constraint, not a bug to work around.

**`GET /players/{id}/relationships/sessions?page[size]=100&include=server`** — paginated session
history (cursor-based via `links.next`), confirmed going back over a year, not just "most recent
session" as some third-party docs implied. Per session:
```json
{
  "attributes": {
    "start": "2026-08-02T15:57:40.261Z",
    "stop": null,
    "firstTime": false,
    "name": "ALTF4",
    "private": false
  },
  "relationships": {
    "server": { "data": { "type": "server", "id": "6803740" } },
    "player": { "data": { "type": "player", "id": "978303806" } },
    "identifiers": { "data": [{ "type": "identifier", "id": "582777637" }] }
  }
}
```
`stop: null` = currently connected (our "online status" signal). `include=server` resolves the
server relationship inline (name, address, ip, port, live pop, status) in the same call — no
second round trip needed. Playtime per server = sum of `(stop ?? now) - start`, grouped by
`relationships.server.id`. Still no SteamID anywhere in this payload either.

### SteamID ↔ BattleMetrics matching strategy

Since BattleMetrics won't hand over the SteamID link directly, we infer it ourselves, and only
when the player is currently online:

1. User submits a SteamID.
2. `GetPlayerSummaries` → if currently in-game, `gameserverip` gives the server IP:port.
3. `GET /servers?filter[search]=<ip>` → resolves to a BattleMetrics server ID.
4. `GET /servers/{id}?include=player` → live roster; match by current display name against the
   Steam `personaname` → identifies which BM internal player `id` is this person, right now.
5. Persist that `steamId → battlemetricsPlayerId` mapping in our own DB once matched, so future
   lookups don't require catching them online again.
6. From the BM player ID, pull `relationships/sessions` for real history/playtime.

**This only works for the initial match while the player is online.** Offline-only players can't
be resolved this way on first lookup — a real limitation to surface in the product, not hide.
Step 2 is now confirmed working live: `gameserverip` is populated for real active Rust sessions
(see the Steam API section above). Still untested: step 3 onward end-to-end (resolving that IP to
a BattleMetrics server and matching the roster by name) — next thing to validate.
