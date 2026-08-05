import {
  Activity,
  Bug,
  Clock,
  Crosshair,
  Hammer,
  Server,
  ShieldAlert,
  ShieldCheck,
  Skull,
  Trophy,
} from "lucide-react";

import { ActivityTimeline } from "@/components/activity-timeline";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  recentHourlyHistory,
  inferredPvpDeaths,
  mockPlayer as p,
  nonPlayerDeaths,
  recentServers,
} from "@/lib/player-data";

function formatHours(minutes: number) {
  return Math.round(minutes / 60).toLocaleString();
}

function formatDate(unixSeconds: number) {
  return new Date(unixSeconds * 1000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function timeAgo(unixSeconds: number) {
  const days = Math.floor((Date.now() / 1000 - unixSeconds) / 86400);
  if (days < 1) return "today";
  if (days === 1) return "yesterday";
  return `${days}d ago`;
}

function StatTile({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="border-border flex flex-col gap-1 border-l px-4 first:border-l-0">
      <div className="text-muted-foreground flex items-center gap-1.5 font-mono text-xs tracking-widest uppercase">
        <Icon className="size-3.5" />
        {label}
      </div>
      <div className="font-display text-3xl tracking-wide">{value}</div>
      {sub && <div className="text-muted-foreground text-xs">{sub}</div>}
    </div>
  );
}

function DeathRow({ label, value, total }: { label: string; value: number; total: number }) {
  const pct = total > 0 ? (value / total) * 100 : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="text-foreground/85 w-28 shrink-0 font-mono text-xs tracking-wide uppercase">
        {label}
      </span>
      <div className="bg-muted h-1.5 flex-1 overflow-hidden rounded-full">
        <div
          className="bg-primary h-full rounded-full"
          style={{ width: `${Math.max(pct, 2)}%` }}
        />
      </div>
      <span className="w-12 shrink-0 text-right font-mono text-xs tabular-nums">
        {value.toLocaleString()}
      </span>
    </div>
  );
}

function ServerRow({
  name,
  minutes,
  online,
  lastPlayed,
  maxMinutes,
}: {
  name: string;
  minutes: number;
  online: boolean;
  lastPlayed: string;
  maxMinutes: number;
}) {
  const pct = maxMinutes > 0 ? (minutes / maxMinutes) * 100 : 0;
  return (
    <div className="flex items-center gap-3">
      <span className="w-56 shrink-0 truncate text-sm">{name}</span>
      <div className="bg-muted h-1.5 flex-1 overflow-hidden rounded-full">
        <div
          className="bg-primary h-full rounded-full"
          style={{ width: `${Math.max(pct, 2)}%` }}
        />
      </div>
      <span className="w-14 shrink-0 text-right font-mono text-xs tabular-nums">
        {(minutes / 60).toFixed(1)}h
      </span>
      <span className="text-muted-foreground w-16 shrink-0 text-right font-mono text-xs tracking-wide uppercase">
        {online ? (
          <span className="text-primary">Live</span>
        ) : (
          lastPlayed
        )}
      </span>
    </div>
  );
}

export default function PlayerPage() {
  const kd = (p.combat.kills / p.combat.deaths).toFixed(2);
  const pvpDeaths = inferredPvpDeaths(p);
  const pvpKd = (p.combat.kills / pvpDeaths).toFixed(2);
  const accuracy = (
    (p.combat.bulletsHitPlayer / p.combat.bulletsFired) *
    100
  ).toFixed(1);
  const nonPlayer = nonPlayerDeaths(p);
  const achievementPct = Math.round(
    (p.progression.achievementsUnlocked / p.progression.achievementsTotal) *
      100
  );

  return (
    <main className="flex-1 px-6 py-12">
      <div className="mx-auto w-full max-w-5xl">
        {/* Identity header */}
        <div className="flex flex-wrap items-center gap-5">
          <div className="bg-accent text-accent-foreground font-display flex size-16 shrink-0 items-center justify-center rounded-full text-2xl uppercase">
            {p.personaName.slice(0, 2)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-3xl tracking-wide uppercase">
                {p.personaName}
              </h1>
              <span className="relative flex size-1.5">
                {p.online && (
                  <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
                )}
                <span
                  className={`relative inline-flex size-1.5 rounded-full ${p.online ? "bg-primary" : "bg-muted-foreground"}`}
                />
              </span>
              <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
                {p.online ? "Online now" : `Last seen ${timeAgo(p.lastLogoff)}`}
              </span>
            </div>
            <div className="text-muted-foreground mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
              <span>{p.steamId}</span>
              <span>·</span>
              <span>{p.countryCode}</span>
              <span>·</span>
              <span>Steam member since {formatDate(p.accountCreated)}</span>
            </div>
          </div>

          <div className="flex gap-2">
            {p.bans.vacBanned || p.bans.communityBanned || p.bans.numberOfGameBans > 0 ? (
              <Badge variant="destructive">
                <ShieldAlert /> Flagged
              </Badge>
            ) : (
              <Badge variant="secondary">
                <ShieldCheck /> No bans
              </Badge>
            )}
          </div>
        </div>

        {/* Top-line stat strip */}
        <div className="border-border mt-8 grid grid-cols-2 gap-y-6 border-y py-6 sm:grid-cols-4">
          <StatTile
            icon={Skull}
            label="PvP K/D"
            value={pvpKd}
            sub={`vs. ${pvpDeaths} inferred player deaths`}
          />
          <StatTile
            icon={Clock}
            label="Playtime"
            value={`${formatHours(p.playtime.forever)}h`}
            sub={`${formatHours(p.playtime.last2Weeks)}h last 2 weeks`}
          />
          <StatTile
            icon={Crosshair}
            label="Kills / Deaths"
            value={`${p.combat.kills} / ${p.combat.deaths}`}
            sub={`${kd} K/D (all-cause)`}
          />
          <StatTile
            icon={Trophy}
            label="Achievements"
            value={`${p.progression.achievementsUnlocked}/${p.progression.achievementsTotal}`}
            sub={`${achievementPct}% complete`}
          />
        </div>

        {/* Activity */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm tracking-widest uppercase">
              <Activity className="text-primary size-4" /> Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ActivityTimeline history={recentHourlyHistory} />
          </CardContent>
        </Card>

        {/* Recent servers */}
        <Card className="mt-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm tracking-widest uppercase">
              <Server className="text-primary size-4" /> Recent servers
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {recentServers.map((s) => (
              <ServerRow
                key={s.name}
                name={s.name}
                minutes={s.minutes}
                online={s.online}
                lastPlayed={s.lastPlayed}
                maxMinutes={recentServers[0].minutes}
              />
            ))}
            <Separator className="my-1" />
            <p className="text-muted-foreground text-xs">
              Last 30 days, by server. Requires matching this player to a live
              server roster at least once — see docs/data-sources.md.
            </p>
          </CardContent>
        </Card>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Combat */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm tracking-widest uppercase">
                <Crosshair className="text-primary size-4" /> Combat
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Headshots
                </div>
                <div className="font-display text-xl">
                  {p.combat.headshots.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Accuracy
                </div>
                <div className="font-display text-xl">{accuracy}%</div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Wounded
                </div>
                <div className="font-display text-xl">
                  {p.combat.wounded.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Assisted
                </div>
                <div className="font-display text-xl">
                  {p.combat.woundedAssisted}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Healed
                </div>
                <div className="font-display text-xl">
                  {p.combat.woundedHealed}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Death breakdown */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm tracking-widest uppercase">
                <Skull className="text-primary size-4" /> Death breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <DeathRow
                label="Other players"
                value={pvpDeaths}
                total={p.combat.deaths}
              />
              <DeathRow
                label="Suicide"
                value={p.deathBreakdown.suicide}
                total={p.combat.deaths}
              />
              <DeathRow
                label="Fall damage"
                value={p.deathBreakdown.fall}
                total={p.combat.deaths}
              />
              <DeathRow
                label="Bear"
                value={p.deathBreakdown.bear}
                total={p.combat.deaths}
              />
              <DeathRow
                label="Wolf"
                value={p.deathBreakdown.wolf}
                total={p.combat.deaths}
              />
              <DeathRow
                label="Other / unknown"
                value={p.deathBreakdown.entity + p.deathBreakdown.selfInflicted}
                total={p.combat.deaths}
              />
              <Separator className="my-1" />
              <p className="text-muted-foreground text-xs">
                {`“Other players” is inferred (all deaths minus every named cause: ${nonPlayer.toLocaleString()} total), not a dedicated stat — Rust doesn’t track PvP deaths separately.`}
              </p>
            </CardContent>
          </Card>

          {/* PvE */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm tracking-widest uppercase">
                <Bug className="text-primary size-4" /> PvE kills
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-4 sm:grid-cols-5">
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Scientists
                </div>
                <div className="font-display text-xl">
                  {p.pve.scientistKills}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Bear
                </div>
                <div className="font-display text-xl">{p.pve.bearKills}</div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Boar
                </div>
                <div className="font-display text-xl">{p.pve.boarKills}</div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Wolf
                </div>
                <div className="font-display text-xl">{p.pve.wolfKills}</div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Stag
                </div>
                <div className="font-display text-xl">{p.pve.stagKills}</div>
              </div>
            </CardContent>
          </Card>

          {/* Progression */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm tracking-widest uppercase">
                <Hammer className="text-primary size-4" /> Progression
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Wood harvested
                </div>
                <div className="font-display text-xl">
                  {p.progression.harvestedWood.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Stone harvested
                </div>
                <div className="font-display text-xl">
                  {p.progression.harvestedStones.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Blocks placed
                </div>
                <div className="font-display text-xl">
                  {p.progression.placedBlocks.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-muted-foreground font-mono text-xs uppercase">
                  Blocks upgraded
                </div>
                <div className="font-display text-xl">
                  {p.progression.upgradedBlocks.toLocaleString()}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
