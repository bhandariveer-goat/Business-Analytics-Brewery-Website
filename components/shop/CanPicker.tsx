"use client";

import { Can } from "@/components/can/Can";
import { Stepper } from "@/components/ui/Stepper";
import type { Beer } from "@/data/beers";

/** Pick a number of cans of each beer, up to a fixed total. */
export function CanPicker({
  beers,
  value,
  onChange,
  total,
  idPrefix = "pick",
}: {
  beers: Beer[];
  value: Record<string, number>;
  onChange: (next: Record<string, number>) => void;
  total: number;
  idPrefix?: string;
}) {
  const picked = Object.values(value).reduce((a, b) => a + b, 0);
  const left = total - picked;

  return (
    <ul className="divide-y divide-driftwood rounded-[var(--radius-card)] border border-driftwood bg-shell">
      {beers.map((beer) => {
        const n = value[beer.slug] ?? 0;
        return (
          <li key={beer.slug} className="flex items-center gap-3 px-3 py-3 sm:gap-4 sm:px-4">
            <Can beer={beer} labelled={false} className="h-16 w-auto shrink-0 sm:h-20" />
            <div className="min-w-0 flex-1">
              <p id={`${idPrefix}-${beer.slug}`} className="font-semibold leading-tight">
                {beer.canName.join(" ")}
              </p>
              <p className="text-sm text-slate">
                {beer.style.split(" with ")[0]} · {beer.abv.toFixed(1)}%
              </p>
            </div>
            <Stepper
              value={n}
              size="sm"
              max={n + Math.max(0, left)}
              label={`${beer.canName.join(" ")} cans`}
              onChange={(next) => onChange({ ...value, [beer.slug]: next })}
            />
          </li>
        );
      })}
    </ul>
  );
}

/** Spread the remaining cans across beers, starting with the ones picked least. */
export function fillRemaining(beers: Beer[], value: Record<string, number>, total: number) {
  const next = { ...value };
  let left = total - Object.values(next).reduce((a, b) => a + b, 0);
  while (left > 0) {
    const pick = [...beers].sort((a, b) => (next[a.slug] ?? 0) - (next[b.slug] ?? 0))[0];
    next[pick.slug] = (next[pick.slug] ?? 0) + 1;
    left -= 1;
  }
  return next;
}

/** Cans as a flat list in beer order, for the carrier preview. */
export function cansList(beers: Beer[], value: Record<string, number>) {
  return beers.flatMap((b) => Array.from({ length: value[b.slug] ?? 0 }, () => b));
}

/** Six cans that show the variety in a larger mix: one of each beer in turn. */
export function sampleSix(beers: Beer[], value: Record<string, number>) {
  const left = { ...value };
  const out: Beer[] = [];
  while (out.length < 6) {
    let took = false;
    for (const b of beers) {
      if (out.length >= 6) break;
      if ((left[b.slug] ?? 0) > 0) {
        out.push(b);
        left[b.slug] -= 1;
        took = true;
      }
    }
    if (!took) break;
  }
  return out;
}
