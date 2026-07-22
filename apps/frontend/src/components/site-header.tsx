const rivets = [
  "top-1 left-1",
  "top-1 right-1",
  "bottom-1 left-1",
  "bottom-1 right-1",
];

export function SiteHeader() {
  return (
    <header className="border-border bg-background sticky top-0 z-20 border-b">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center px-6">
        <div className="border-border bg-card relative border px-4 py-1.5">
          {rivets.map((pos) => (
            <span
              key={pos}
              className={`bg-foreground/40 absolute size-1 rounded-full ${pos}`}
              aria-hidden
            />
          ))}
          <span className="font-display text-lg tracking-wider uppercase">
            <span className="text-foreground">RUST</span>
            <span className="text-primary">TRACKER</span>
          </span>
        </div>
      </div>
      <div className="stripe-hazard h-1 opacity-60" aria-hidden />
    </header>
  );
}
