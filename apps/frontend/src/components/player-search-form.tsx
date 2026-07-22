"use client";

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";

export function PlayerSearchForm() {
  const [query, setQuery] = useState("");

  return (
    <form
      className="flex h-16 w-full items-center gap-3 px-4"
      onSubmit={(e) => e.preventDefault()}
    >
      <Search className="text-muted-foreground size-5 shrink-0" />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Steam ID, SteamID64, or profile URL"
        aria-label="Steam ID or profile URL"
        className="placeholder:text-muted-foreground h-full flex-1 bg-transparent text-base outline-none sm:text-lg"
        autoFocus
      />
      <Button
        type="submit"
        className="h-9 gap-1.5 px-3.5"
        aria-label="Search"
      >
        Search
        <ArrowRight className="size-4" />
      </Button>
    </form>
  );
}
