// Mock data for laying out the player stats page. Not real — purely for
// figuring out the design. Swap for a live fetch once the layout is settled.

export interface PlayerData {
  steamId: string;
  personaName: string;
  profileUrl: string;
  countryCode: string;
  accountCreated: number; // unix seconds
  lastLogoff: number; // unix seconds
  online: boolean;
  bans: {
    vacBanned: boolean;
    communityBanned: boolean;
    numberOfGameBans: number;
  };
  playtime: {
    forever: number; // minutes
    last2Weeks: number; // minutes
  };
  combat: {
    kills: number; // kill_player
    deaths: number; // all-cause
    headshots: number;
    bulletsFired: number;
    bulletsHitPlayer: number;
    wounded: number;
    woundedAssisted: number;
    woundedHealed: number;
  };
  deathBreakdown: {
    suicide: number;
    fall: number;
    selfInflicted: number;
    entity: number;
    wolf: number;
    bear: number;
  };
  pve: {
    scientistKills: number;
    bearKills: number;
    boarKills: number;
    wolfKills: number;
    stagKills: number;
    chickenKills: number;
  };
  progression: {
    achievementsUnlocked: number;
    achievementsTotal: number;
    harvestedWood: number;
    harvestedStones: number;
    placedBlocks: number;
    upgradedBlocks: number;
  };
}

export const mockPlayer: PlayerData = {
  steamId: "76561198000000000",
  personaName: "RustyRaider",
  profileUrl: "https://steamcommunity.com/profiles/76561198000000000/",
  countryCode: "US",
  accountCreated: 1420070400,
  lastLogoff: 1785700000,
  online: true,
  bans: {
    vacBanned: false,
    communityBanned: false,
    numberOfGameBans: 0,
  },
  playtime: {
    forever: 62400,
    last2Weeks: 3200,
  },
  combat: {
    kills: 640,
    deaths: 590,
    headshots: 980,
    bulletsFired: 22000,
    bulletsHitPlayer: 4100,
    wounded: 300,
    woundedAssisted: 20,
    woundedHealed: 25,
  },
  deathBreakdown: {
    suicide: 120,
    fall: 10,
    selfInflicted: 4,
    entity: 40,
    wolf: 6,
    bear: 15,
  },
  pve: {
    scientistKills: 210,
    bearKills: 45,
    boarKills: 90,
    wolfKills: 30,
    stagKills: 12,
    chickenKills: 8,
  },
  progression: {
    achievementsUnlocked: 58,
    achievementsTotal: 66,
    harvestedWood: 1500000,
    harvestedStones: 900000,
    placedBlocks: 18000,
    upgradedBlocks: 9000,
  },
};

export function nonPlayerDeaths(p: PlayerData) {
  const d = p.deathBreakdown;
  return d.suicide + d.fall + d.selfInflicted + d.entity + d.wolf + d.bear;
}

export function inferredPvpDeaths(p: PlayerData) {
  return p.combat.deaths - nonPlayerDeaths(p);
}

export interface RecentServer {
  name: string;
  minutes: number; // in the recent window (last 30 days)
  online: boolean;
  lastPlayed: string; // relative label, mock only
}

export const recentServers: RecentServer[] = [
  { name: "Rustafied.com - US Large", minutes: 2520, online: true, lastPlayed: "now" },
  { name: "Facepunch 1 - Long Duo Trio No BPs", minutes: 1080, online: false, lastPlayed: "2d ago" },
  { name: "Rusty Moose | EU Main", minutes: 540, online: false, lastPlayed: "5d ago" },
  { name: "[Oxide] Just Wiped 2x", minutes: 300, online: false, lastPlayed: "9d ago" },
  { name: "reddit.com/r/PlayRust - US Main", minutes: 120, online: false, lastPlayed: "3w ago" },
];

// Deterministic pseudo-random generator so the mock heatmap doesn't
// reshuffle on every render/refresh.
function mulberry32(seed: number) {
  return function random() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface DayHours {
  date: string; // YYYY-MM-DD
  minutesByHour: number[]; // 24 entries, minutes played in each hour that day
}

const RECENT_END = new Date("2026-08-03T00:00:00Z");
const RECENT_DAYS = 14;

/** Actual per-day, per-hour history for the last 14 real days — columns = dates, rows = hours. */
export const recentHourlyHistory: DayHours[] = (() => {
  const random = mulberry32(7);
  const hourWeight = (h: number) => {
    const evening = Math.exp(-((h - 20) ** 2) / (2 * 3.5 ** 2));
    const lunch = 0.25 * Math.exp(-((h - 13) ** 2) / (2 * 1.5 ** 2));
    return evening + lunch;
  };

  const days: DayHours[] = [];
  for (let i = RECENT_DAYS - 1; i >= 0; i--) {
    const date = new Date(RECENT_END);
    date.setUTCDate(date.getUTCDate() - i);
    const playedToday = random() > 0.15; // most days played, a few skipped
    const minutesByHour = Array.from({ length: 24 }, (_, h) => {
      if (!playedToday) return 0;
      const base = hourWeight(h) * 60;
      const jitter = random();
      return jitter > 0.4 ? Math.min(60, Math.round(base * (0.6 + jitter))) : 0;
    });
    days.push({ date: date.toISOString().slice(0, 10), minutesByHour });
  }
  return days;
})();
