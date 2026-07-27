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
        "border-border bg-card text-foreground flex h-14 w-full items-center border pl-4 pr-1.5 transition-colors",
        focused && "border-[color:var(--terminal-focus)]"
      )}
      onSubmit={(e) => e.preventDefault()}
    >
      <span aria-hidden className="text-muted-foreground mr-2 shrink-0 font-bold">
        &gt;
      </span>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="steam id, steamid64, or profile url"
        aria-label="Steam ID or profile URL"
        style={{ caretColor: "var(--terminal-focus)" }}
        className="placeholder:text-muted-foreground h-full flex-1 bg-transparent px-1 text-base outline-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className={cn(
          "border-border text-foreground hover:bg-foreground hover:text-background flex size-10 shrink-0 items-center justify-center border transition-colors",
          focused && "border-[color:var(--terminal-focus)]"
        )}
      >
        <ArrowRight className="size-4" strokeWidth={2.5} />
      </button>
    </form>
  );
}
