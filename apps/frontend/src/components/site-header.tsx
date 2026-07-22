export function SiteHeader() {
  return (
    <header className="border-border bg-background/85 sticky top-0 z-20 border-b backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2.5 px-6">
        <svg viewBox="0 0 24 24" className="text-primary size-5" aria-hidden>
          <circle
            cx="12"
            cy="12"
            r="9"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            opacity="0.5"
          />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
          <path
            d="M12 1v4M12 19v4M1 12h4M19 12h4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <span className="font-display text-lg font-bold tracking-tight">
          <span className="text-foreground">RUST</span>
          <span className="text-primary">TRACKER</span>
        </span>
      </div>
    </header>
  );
}
