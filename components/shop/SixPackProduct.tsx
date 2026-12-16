"use client";

import Link from "next/link";
import { useState } from "react";
import { SixPack } from "@/components/can/SixPack";
import { Button } from "@/components/ui/Button";
import { Stepper } from "@/components/ui/Stepper";
import { CheckIcon } from "@/components/ui/icons";
import { addSixPack } from "@/lib/cart";
import { money } from "@/lib/format";
import { PRICES } from "@/data/pricing";
import type { Beer } from "@/data/beers";

export function SixPackProduct({ beer }: { beer: Beer }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState<number | null>(null);
  return (
    <article className="flex flex-col rounded-[var(--radius-card)] border border-driftwood bg-shell p-4 sm:p-5">
      <div className="rounded-xl bg-dune px-[8%] pb-[5%] pt-[7%]">
        <SixPack beers={[beer]} className="w-full" />
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[1.25rem] leading-tight">
            <Link href={`/beers/${beer.slug}`} className="hover:underline hover:underline-offset-4">
              {beer.name}
            </Link>
          </h3>
          <p className="shrink-0 font-semibold tabular-nums">{money(PRICES.sixPack)}</p>
        </div>
        <p className="mt-1 text-sm text-slate">
          {beer.style} · {beer.abv.toFixed(1)}% · six 12 oz cans
        </p>
        <p className="mt-2 flex-1 text-[0.95rem] text-harbor">{beer.tagline}</p>
        <div className="mt-4 flex items-center gap-3">
          <Stepper value={qty} onChange={setQty} min={1} max={24} label={beer.name} size="sm" />
          <Button
            className="flex-1"
            onClick={() => {
              addSixPack(beer.slug, qty);
              setAdded(qty);
            }}
          >
            Add to cart
          </Button>
        </div>
        <div aria-live="polite" className="min-h-6">
          {added !== null && (
            <p className="mt-2 flex items-center gap-1.5 text-sm text-success">
              <CheckIcon className="size-4" />
              <span className="font-semibold">Added {added} to cart.</span>
              <Link href="/cart" className="font-semibold text-navy underline underline-offset-2">
                View cart
              </Link>
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
