export function SiteHeader() {
  return (
    <header className="border-border bg-background sticky top-0 z-20 border-b">
      <div className="bg-primary h-0.5" aria-hidden />
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-2.5 px-6">
        <span className="bg-primary size-3" aria-hidden />
        <span className="font-display text-xl tracking-wide uppercase">
          <span className="text-foreground">RUST</span>
          <span className="text-primary">TRACKER</span>
        </span>
      </div>
    </header>
  );
}
