import { History, Signal, Timer } from "lucide-react";

import { PlayerSearchForm } from "@/components/player-search-form";

const capabilities = [
  { icon: Signal, label: "Online status" },
  { icon: History, label: "Session history" },
  { icon: Timer, label: "Playtime" },
];

export default function Home() {
  return (
    <main className="relative flex flex-1 flex-col justify-center overflow-hidden px-6 py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(circle at 78% 42%, transparent 0, transparent 8%, color-mix(in oklch, var(--primary) 8%, transparent) 8%, transparent 8.4%, transparent 16%, color-mix(in oklch, var(--primary) 7%, transparent) 16%, transparent 16.4%, transparent 24%, color-mix(in oklch, var(--primary) 6%, transparent) 24%, transparent 24.4%, transparent 34%, color-mix(in oklch, var(--primary) 5%, transparent) 34%, transparent 34.4%, transparent 46%, color-mix(in oklch, var(--primary) 4%, transparent) 46%, transparent 46.3%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: controls */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="relative flex size-1.5">
              <span className="bg-primary absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
              <span className="bg-primary relative inline-flex size-1.5 rounded-full" />
            </span>
            <span className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
              Steam &amp; Rust player lookup
            </span>
          </div>

          <h1 className="font-display mt-5 text-5xl leading-[1.02] font-bold tracking-tight text-balance sm:text-6xl">
            <span className="text-foreground">Lookup any Rust</span>{" "}
            <span className="text-primary">player&apos;s stats</span>
          </h1>

          <p className="text-muted-foreground mt-5 max-w-md text-balance">
            Enter a Steam ID, SteamID64, or profile URL to look up their
            status.
          </p>

          <div className="mt-8 max-w-lg">
            <PlayerSearchForm />
            <p className="text-muted-foreground mt-3 font-mono text-xs">
              e.g. 76561198000000000 or steamcommunity.com/id/username
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {capabilities.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2">
                <Icon className="text-primary size-3.5" />
                <span className="text-foreground/80 font-mono text-xs tracking-wider uppercase">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: chart panel */}
        <div className="relative hidden aspect-square w-full lg:block">
          <div className="border-border bg-card/40 absolute inset-0 rounded-sm border" />

          {/* corner ticks */}
          {[
            "left-3 top-3 border-l-2 border-t-2",
            "right-3 top-3 border-r-2 border-t-2",
            "left-3 bottom-3 border-l-2 border-b-2",
            "right-3 bottom-3 border-r-2 border-b-2",
          ].map((pos) => (
            <span
              key={pos}
              className={`border-primary/70 absolute size-4 ${pos}`}
              aria-hidden
            />
          ))}

          {/* grid lines */}
          <div
            className="absolute inset-6 opacity-40"
            style={{
              backgroundImage:
                "linear-gradient(to right, color-mix(in oklch, var(--primary) 14%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--primary) 14%, transparent) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
            aria-hidden
          />

          {/* contour rings */}
          <div
            className="absolute inset-6"
            style={{
              backgroundImage:
                "radial-gradient(circle at 42% 55%, transparent 0, transparent 14%, color-mix(in oklch, var(--primary) 22%, transparent) 14%, transparent 14.6%, transparent 26%, color-mix(in oklch, var(--primary) 18%, transparent) 26%, transparent 26.6%, transparent 40%, color-mix(in oklch, var(--primary) 14%, transparent) 40%, transparent 40.6%)",
            }}
            aria-hidden
          />

          {/* sonar marker */}
          <div
            className="absolute"
            style={{ left: "42%", top: "55%" }}
            aria-hidden
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              <span className="border-primary sonar-ring absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border" />
              <span className="border-primary sonar-ring-delay absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full border" />
              <span className="bg-primary shadow-[0_0_16px_2px_var(--primary)] relative block size-2.5 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
