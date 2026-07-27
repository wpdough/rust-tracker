"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

export function PlayerSearchForm() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  return (
    <form
      className={cn(
        "border-primary/30 bg-card flex h-14 w-full items-center border pl-4 pr-1.5 text-[color:var(--terminal-amber)] transition-colors",
        focused &&
          "border-[color:var(--terminal-green)] text-[color:var(--terminal-green)]"
      )}
      onSubmit={(e) => e.preventDefault()}
    >
      <span aria-hidden className="mr-2 shrink-0 font-bold">
        &gt;
      </span>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="steam id, steamid64, or profile url"
        aria-label="Steam ID or profile URL"
        className="placeholder:text-current placeholder:opacity-50 h-full flex-1 bg-transparent px-1 text-base text-current outline-none"
      />
      <span
        aria-hidden
        className={cn(
          "terminal-caret mr-2 h-5 w-2.5 shrink-0 bg-current",
          focused ? "opacity-100" : "opacity-40"
        )}
      />
      <button
        type="submit"
        aria-label="Search"
        className="border-current text-current hover:bg-current hover:text-background flex size-10 shrink-0 items-center justify-center border transition-colors"
      >
        <ArrowRight className="size-4" strokeWidth={2.5} />
      </button>
    </form>
  );
}
