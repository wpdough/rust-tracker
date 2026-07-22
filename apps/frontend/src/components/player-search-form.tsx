"use client";

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";

import { cn } from "@/lib/utils";

export function PlayerSearchForm() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <div
      className={cn(
        "clip-hud p-px transition-colors",
        focused ? "bg-primary" : "bg-border"
      )}
    >
      <form
        className="bg-card clip-hud flex h-14 items-center pl-4 pr-1.5"
        onSubmit={(e) => e.preventDefault()}
      >
        <Search className="text-muted-foreground size-4 shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Steam ID, SteamID64, or profile URL"
          aria-label="Steam ID or profile URL"
          className="placeholder:text-muted-foreground h-full flex-1 bg-transparent px-3 text-base outline-none"
        />
        <button
          type="submit"
          aria-label="Search"
          className="bg-primary text-primary-foreground hover:bg-primary/85 clip-hud-sm flex h-10 items-center gap-2 px-4 font-display text-sm font-bold tracking-widest uppercase transition-colors"
        >
          Search
          <ArrowRight className="size-4" strokeWidth={2.5} />
        </button>
      </form>
    </div>
  );
}
