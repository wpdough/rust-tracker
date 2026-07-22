import { History, Signal, Timer } from "lucide-react";

import { PlayerSearchForm } from "@/components/player-search-form";

const capabilities = [
  { icon: Signal, label: "Online status" },
  { icon: History, label: "Session history" },
  { icon: Timer, label: "Playtime" },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col justify-center px-6 py-20">
      <div className="mx-auto w-full max-w-5xl">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="relative flex size-1.5">
              <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
              <span className="bg-primary relative inline-flex size-1.5 rounded-full" />
            </span>
            <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
              Steam &amp; Rust player lookup
            </span>
          </div>

          <h1 className="font-display mt-6 text-5xl leading-[1.05] tracking-wide uppercase sm:text-6xl">
            <span className="text-foreground block">Lookup any Rust</span>
            <span className="border-primary/70 text-primary mt-3 inline-block -rotate-1 border-4 border-double px-4 py-1">
              player&apos;s stats
            </span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-md text-balance">
            Enter a Steam ID, SteamID64, or profile URL to look up their
            status.
          </p>

          <div className="mt-8 max-w-2xl">
            <PlayerSearchForm />
            <p className="text-muted-foreground mt-3 font-mono text-xs">
              e.g. 76561198000000000 or steamcommunity.com/id/username
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          {capabilities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="border-border flex items-center gap-3 border border-dashed px-5 py-3"
            >
              <span className="stripe-hazard h-6 w-1.5 opacity-70" aria-hidden />
              <Icon className="text-primary size-4" />
              <span className="text-foreground/85 font-mono text-sm tracking-wider uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
