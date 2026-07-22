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
        <div className="max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="relative flex size-1.5">
              <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
              <span className="bg-primary relative inline-flex size-1.5 rounded-full" />
            </span>
            <span className="text-muted-foreground font-mono text-xs tracking-widest uppercase">
              Steam &amp; Rust player lookup
            </span>
          </div>

          <h1 className="font-display mt-5 text-6xl leading-[0.95] tracking-wide text-balance uppercase sm:text-7xl">
            <span className="text-foreground">Lookup any Rust</span>{" "}
            <span className="text-primary">player&apos;s stats</span>
          </h1>

          <p className="text-muted-foreground mt-5 max-w-md text-balance">
            Enter a Steam ID, SteamID64, or profile URL to look up their
            status.
          </p>

          <div className="mt-8">
            <PlayerSearchForm />
            <p className="text-muted-foreground mt-3 font-mono text-xs">
              e.g. 76561198000000000 or steamcommunity.com/id/username
            </p>
          </div>
        </div>

        <div className="border-border mt-14 grid grid-cols-1 border-t sm:grid-cols-3">
          {capabilities.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="border-border flex items-center gap-3 border-b px-1 py-4 sm:border-b-0"
            >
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
