export function SiteHeader() {
  return (
    <header className="border-border bg-background/95 sticky top-0 z-20 border-b backdrop-blur-sm">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-2 px-6">
        <span
          aria-hidden
          className="bg-primary terminal-caret size-2"
          style={{ animationDuration: "1.4s" }}
        />
        <span className="font-display text-lg tracking-wide uppercase">
          [<span className="text-foreground">RUST</span>
          <span className="text-primary">TRACKER</span>]
        </span>
      </div>
    </header>
  );
}
