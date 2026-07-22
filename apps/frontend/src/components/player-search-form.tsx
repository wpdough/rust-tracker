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
        "border-input bg-card flex h-14 w-full items-center rounded-sm border pl-4 pr-1.5 transition-colors",
        focused && "border-primary"
      )}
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
        className="bg-primary text-primary-foreground hover:bg-primary/85 flex size-10 shrink-0 items-center justify-center rounded-sm transition-colors"
      >
        <ArrowRight className="size-4" strokeWidth={2.5} />
      </button>
    </form>
  );
}
