export function SiteFooter() {
  return (
    <footer className="border-border border-t">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-2 px-6 py-5">
        <span className="bg-primary size-1.5 rounded-full" aria-hidden />
        <p className="text-muted-foreground font-mono text-xs">
          RustTracker.gg is a fan-made tool and is not affiliated with
          Facepunch Studios or Valve.
        </p>
      </div>
    </footer>
  );
}
