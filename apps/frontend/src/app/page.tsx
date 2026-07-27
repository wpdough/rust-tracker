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
          <p className="text-primary text-xs tracking-[0.2em] uppercase">
            &gt; signal lost — reconnecting to Rust servers
          </p>

          <h1 className="font-display mt-4 text-4xl leading-[1.15] font-bold tracking-tight uppercase sm:text-5xl">
            Lookup any Rust
            <br />
            player&apos;s stats
          </h1>

          <p className="text-muted-foreground mt-5 max-w-md text-balance">
            Enter a Steam ID, SteamID64, or profile URL to look up their
            status.
          </p>

          <div className="mt-8">
            <PlayerSearchForm />
            <p className="text-muted-foreground mt-3 text-xs">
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
              <span className="text-muted-foreground text-xs">[ok]</span>
              <Icon className="text-primary size-4" />
              <span className="text-foreground/85 text-sm tracking-wider uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
