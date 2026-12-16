"use client";

import { useState } from "react";
import { BeerCard } from "./BeerCard";
import type { Beer } from "@/data/beers";

type Filter = "all" | "core" | "seasonal";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All beers" },
  { id: "core", label: "Year-round" },
  { id: "seasonal", label: "Seasonal" },
];

export function BeerGrid({ beers }: { beers: Beer[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? beers : beers.filter((b) => b.category === filter);

  return (
    <div>
      <div role="group" aria-label="Filter beers" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const count = f.id === "all" ? beers.length : beers.filter((b) => b.category === f.id).length;
          const active = filter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.id)}
              className={`min-h-11 rounded-full border px-5 text-[0.95rem] font-semibold transition-colors ${
                active ? "border-navy bg-navy text-shell" : "border-driftwood bg-shell text-navy hover:border-navy"
              }`}
            >
              {f.label} <span className={active ? "text-[#b9c4d4]" : "text-slate"}>({count})</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {shown.length} beers
      </p>
      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
        {shown.map((beer, i) => (
          <BeerCard key={beer.slug} beer={beer} headingLevel="h2" index={i} />
        ))}
      </div>
    </div>
  );
}
