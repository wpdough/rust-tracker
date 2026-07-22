export function SiteHeader() {
  return (
    <header className="border-border bg-background/85 sticky top-0 z-20 border-b backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center gap-2.5 px-6">
        <span
          className="bg-primary clip-notch-tr size-4"
          aria-hidden
        />
        <span className="font-display text-xl leading-none font-bold tracking-wide uppercase">
          <span className="text-foreground">RUST</span>
          <span className="text-primary">TRACKER</span>
        </span>
      </div>
    </header>
  );
}
