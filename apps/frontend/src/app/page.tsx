import { History, Signal, Timer } from "lucide-react";

import { PlayerSearchForm } from "@/components/player-search-form";

const capabilities = [
  { id: "01", icon: Signal, label: "Online status" },
  { id: "02", icon: History, label: "Session history" },
  { id: "03", icon: Timer, label: "Playtime" },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col justify-center py-14">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="flex items-center gap-2">
          <span className="relative flex size-2">
            <span className="bg-chart-1 absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
            <span className="bg-chart-1 relative inline-flex size-2 rounded-full" />
          </span>
          <span className="text-muted-foreground font-mono text-xs tracking-[0.2em] uppercase">
            Steam &amp; Rust player lookup
          </span>
        </div>

        <h1 className="font-display mt-6 text-[clamp(2.75rem,9vw,8rem)] leading-[0.98] tracking-tight uppercase">
          <span className="block">Lookup any Rust</span>
          <span
            className="block text-transparent"
            style={{ WebkitTextStroke: "1.5px var(--foreground)" }}
          >
            player&apos;s stats
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-muted-foreground max-w-md text-balance">
            Enter a Steam ID, SteamID64, or profile URL to look up their
            status.
          </p>
          <p className="text-muted-foreground font-mono text-xs">
            e.g. 76561198000000000 or steamcommunity.com/id/username
          </p>
        </div>

        <div className="mt-5">
          <PlayerSearchForm />
        </div>

        <div className="mt-12">
          {capabilities.map(({ id, icon: Icon, label }) => (
            <div
              key={label}
              className="border-border group flex items-center gap-5 border-b py-4 first:border-t"
            >
              <span className="font-display text-muted-foreground w-14 text-2xl leading-none tabular-nums">
                {id}
              </span>
              <Icon className="text-foreground size-5 shrink-0" />
              <span className="font-display flex-1 text-xl tracking-wide uppercase sm:text-2xl">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
