"use client";

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";

import { cn } from "@/lib/utils";

const rivets = [
  "top-1.5 left-1.5",
  "top-1.5 right-1.5",
  "bottom-1.5 left-1.5",
  "bottom-1.5 right-1.5",
];

export function PlayerSearchForm() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <form
      className={cn(
        "border-border bg-card relative flex h-16 w-full items-center border-2 pl-5 pr-2.5 transition-colors",
        focused && "border-primary"
      )}
      onSubmit={(e) => e.preventDefault()}
    >
      {rivets.map((pos) => (
        <span
          key={pos}
          className={`bg-foreground/40 absolute size-1 rounded-full ${pos}`}
          aria-hidden
        />
      ))}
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
        className="bg-primary text-primary-foreground hover:bg-primary/85 font-display flex h-11 items-center gap-2 px-5 text-sm tracking-widest uppercase transition-colors"
      >
        Search
        <ArrowRight className="size-4" strokeWidth={2.5} />
      </button>
    </form>
  );
}
