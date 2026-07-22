import { Activity, ChevronRight, History, Signal, Timer } from "lucide-react";

import { PlayerSearchForm } from "@/components/player-search-form";

const capabilities = [
  { icon: Signal, label: "Online status" },
  { icon: History, label: "Session history" },
  { icon: Timer, label: "Playtime" },
];

export default function Home() {
  return (
    <div className="flex h-full flex-col">
      {/* top bar */}
      <header className="border-border flex h-14 shrink-0 items-center justify-between border-b px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="bg-primary flex size-6 items-center justify-center rounded-md">
            <Activity className="text-primary-foreground size-4" strokeWidth={2.5} />
          </span>
          <span className="text-sm font-semibold tracking-tight">
            RustTracker
          </span>
        </div>
        <div className="border-border bg-card flex items-center gap-2 rounded-full border px-3 py-1">
          <span className="relative flex size-1.5">
            <span className="bg-chart-1 absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" />
            <span className="bg-chart-1 relative inline-flex size-1.5 rounded-full" />
          </span>
          <span className="text-muted-foreground font-mono text-[11px] tracking-wide">
            Steam &amp; Rust player lookup
          </span>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* left rail */}
        <nav className="border-border hidden w-14 shrink-0 flex-col items-center gap-1 border-r py-4 sm:flex">
          <span className="bg-accent text-accent-foreground flex size-9 items-center justify-center rounded-lg">
            <Signal className="size-4" />
          </span>
          {[History, Timer].map((Icon, i) => (
            <span
              key={i}
              className="text-muted-foreground/50 flex size-9 items-center justify-center rounded-lg"
            >
              <Icon className="size-4" />
            </span>
          ))}
        </nav>

        {/* stage */}
        <main className="relative flex min-w-0 flex-1 items-center justify-center overflow-hidden p-6">
          {/* skeleton dashboard behind */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            aria-hidden
          >
            <div className="mx-auto grid h-full max-w-4xl grid-cols-3 grid-rows-3 gap-4 p-8">
              <div className="border-border col-span-2 rounded-lg border p-4">
                <svg viewBox="0 0 300 60" className="mt-6 h-14 w-full" preserveAspectRatio="none">
                  <polyline
                    points="0,45 40,38 80,42 120,25 160,30 200,14 240,22 300,8"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="1.5"
                    vectorEffect="non-scaling-stroke"
                    opacity="0.5"
                  />
                </svg>
              </div>
              <div className="border-border rounded-lg border" />
              <div className="border-border flex items-end gap-1.5 rounded-lg border p-4">
                {[40, 65, 30, 80, 55, 70, 45].map((h, i) => (
                  <span
                    key={i}
                    className="bg-primary/30 flex-1 rounded-sm"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="border-border col-span-2 rounded-lg border" />
              <div className="border-border col-span-3 rounded-lg border" />
            </div>
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 45%, transparent 0, var(--background) 75%)",
            }}
            aria-hidden
          />

          {/* command palette */}
          <div className="relative w-full max-w-xl">
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                Lookup any Rust player&apos;s stats
              </h1>
              <p className="text-muted-foreground mt-2 text-sm text-balance">
                Enter a Steam ID, SteamID64, or profile URL to look up their
                status.
              </p>
            </div>

            <div className="border-border bg-popover overflow-hidden rounded-xl border shadow-2xl shadow-black/50">
              <div className="border-border border-b">
                <PlayerSearchForm />
              </div>

              <div className="p-1.5">
                <p className="text-muted-foreground/70 px-2.5 pt-1.5 pb-1 font-mono text-[10px] tracking-widest uppercase">
                  Tracks
                </p>
                {capabilities.map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="group hover:bg-accent flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors"
                  >
                    <span className="text-muted-foreground bg-secondary flex size-7 items-center justify-center rounded-md">
                      <Icon className="size-4" />
                    </span>
                    <span className="flex-1 text-sm">{label}</span>
                    <ChevronRight className="text-muted-foreground/40 size-4" />
                  </div>
                ))}
              </div>

              <div className="border-border bg-card/50 flex items-center justify-between border-t px-3 py-2">
                <span className="text-muted-foreground font-mono text-[10px]">
                  e.g. 76561198000000000 or steamcommunity.com/id/username
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* bottom bar */}
      <footer className="border-border flex h-10 shrink-0 items-center border-t px-4 sm:px-6">
        <p className="text-muted-foreground/70 font-mono text-[11px]">
          RustTracker.gg is a fan-made tool and is not affiliated with Facepunch
          Studios or Valve.
        </p>
      </footer>
    </div>
  );
}
