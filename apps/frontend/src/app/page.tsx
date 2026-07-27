import { History, Signal, Timer } from "lucide-react";

import { PlayerSearchForm } from "@/components/player-search-form";

const capabilities = [
  { icon: Signal, label: "Online status" },
  { icon: History, label: "Session history" },
  { icon: Timer, label: "Playtime" },
];

export default function Home() {
  return (
    <main className="relative z-0 flex flex-1 flex-col justify-center px-6 py-20">
      <div className="mx-auto w-full max-w-5xl">
        <div className="max-w-2xl">
          <p className="font-pixel text-primary/70 terminal-row text-lg tracking-[0.2em] uppercase">
            &gt; signal lost_ reconnecting to rust servers
          </p>

          <h1 className="font-display terminal-row mt-4 text-4xl leading-[1.15] font-bold tracking-tight uppercase [animation-delay:80ms] sm:text-5xl">
            Lookup any Rust
            <br />
            player&apos;s stats
          </h1>

          <p className="text-muted-foreground terminal-row mt-5 max-w-md [animation-delay:140ms]">
            Enter a Steam ID, SteamID64, or profile URL to look up their
            status.
          </p>

          <div className="terminal-row mt-8 [animation-delay:200ms]">
            <PlayerSearchForm />
            <p className="text-muted-foreground mt-3 text-xs">
              e.g. 76561198000000000 or steamcommunity.com/id/username
            </p>
          </div>
        </div>

        <div className="border-border mt-14 grid grid-cols-1 border-t sm:grid-cols-3">
          {capabilities.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className="border-border terminal-row flex items-center gap-3 border-b px-1 py-4 sm:border-b-0"
              style={{ animationDelay: `${260 + i * 120}ms` }}
            >
              <span className="text-primary/50 text-xs">[ok]</span>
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
