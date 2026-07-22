"use client";

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";

import { cn } from "@/lib/utils";

export function PlayerSearchForm() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <form
      className={cn(
        "border-border flex h-20 w-full items-center border-y transition-colors sm:h-24",
        focused && "border-foreground"
      )}
      onSubmit={(e) => e.preventDefault()}
    >
      <Search className="text-muted-foreground size-5 shrink-0" />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Steam ID, SteamID64, or profile URL"
        aria-label="Steam ID or profile URL"
        className="placeholder:text-muted-foreground h-full flex-1 bg-transparent px-4 text-lg outline-none sm:text-2xl"
      />
      <button
        type="submit"
        aria-label="Search"
        className="border-foreground text-foreground hover:bg-foreground hover:text-background flex h-12 items-center gap-2.5 border px-5 text-sm font-semibold tracking-[0.15em] uppercase transition-colors sm:px-7"
      >
        Search
        <ArrowRight className="size-4" strokeWidth={2.5} />
      </button>
    </form>
  );
}
