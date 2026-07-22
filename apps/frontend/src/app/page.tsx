import { History, Signal, Timer } from "lucide-react";

import { PlayerSearchForm } from "@/components/player-search-form";

const capabilities = [
  { id: "01", icon: Signal, label: "Online status" },
  { id: "02", icon: History, label: "Session history" },
  { id: "03", icon: Timer, label: "Playtime" },
];

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-45deg, color-mix(in oklch, var(--foreground) 4%, transparent) 0, color-mix(in oklch, var(--foreground) 4%, transparent) 1px, transparent 1px, transparent 9px)",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, transparent 55%, black 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, transparent 55%, black 100%)",
        }}
        aria-hidden
      />

      <div className="relative flex w-full max-w-2xl flex-col items-center text-center">
        <div className="border-primary/40 bg-primary/10 clip-hud-sm inline-flex items-center gap-2 border px-3 py-1">
          <span className="relative flex size-1.5">
            <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
            <span className="bg-primary relative inline-flex size-1.5 rounded-full" />
          </span>
          <span className="text-foreground/90 font-mono text-xs tracking-[0.18em] uppercase">
            Steam &amp; Rust player lookup
          </span>
        </div>

        <h1 className="font-display mt-6 text-6xl leading-[0.9] font-bold tracking-wide text-balance uppercase sm:text-7xl">
          <span className="text-foreground">Lookup any Rust</span>{" "}
          <span className="text-primary">player&apos;s stats</span>
        </h1>

        <p className="text-muted-foreground mt-5 max-w-md text-balance">
          Enter a Steam ID, SteamID64, or profile URL to look up their status.
        </p>

        <div className="mt-8 w-full">
          <PlayerSearchForm />
          <p className="text-muted-foreground mt-3 font-mono text-xs">
            e.g. 76561198000000000 or steamcommunity.com/id/username
          </p>
        </div>

        <div className="mt-12 grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
          {capabilities.map(({ id, icon: Icon, label }) => (
            <div
              key={label}
              className="border-border bg-card clip-notch-tr relative border px-4 py-4 text-left"
            >
              <span className="bg-primary absolute top-0 left-0 h-0.5 w-10" />
              <div className="flex items-center justify-between">
                <Icon className="text-primary size-4" />
                <span className="text-muted-foreground/60 font-mono text-xs">
                  {id}
                </span>
              </div>
              <span className="text-foreground/90 mt-3 block font-mono text-sm tracking-wider uppercase">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
