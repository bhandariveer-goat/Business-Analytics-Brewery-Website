"use client";

import Link from "next/link";
import { useState } from "react";
import { SixPack } from "@/components/can/SixPack";
import { Button, ButtonLink } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { addMixSix } from "@/lib/cart";
import { money } from "@/lib/format";
import { AVAILABLE_BEERS } from "@/data/beers";
import { PRICES } from "@/data/pricing";
import { CanPicker, cansList, fillRemaining } from "./CanPicker";

const TOTAL = 6;

export function MixBuilder() {
  const [cans, setCans] = useState<Record<string, number>>({});
  const [added, setAdded] = useState(false);
  const picked = Object.values(cans).reduce((a, b) => a + b, 0);
  const left = TOTAL - picked;
  const list = cansList(AVAILABLE_BEERS, cans);

  if (added) {
    return (
      <div className="mx-auto max-w-[560px] rounded-[var(--radius-card)] border border-driftwood bg-shell p-8 text-center" role="status">
        <span className="mx-auto grid size-12 place-items-center rounded-full bg-[#e3efe6] text-success">
          <CheckIcon className="size-6" />
        </span>
        <h2 className="mt-4 text-[1.75rem]">Your Mix Six is in the cart</h2>
        <p className="mt-2 text-harbor">
          {Object.entries(cans)
            .filter(([, n]) => n > 0)
            .map(([slug, n]) => `${n} × ${AVAILABLE_BEERS.find((b) => b.slug === slug)!.canName.join(" ")}`)
            .join(", ")}
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/cart">Go to cart</ButtonLink>
          <Button
            variant="secondary"
            onClick={() => {
              setCans({});
              setAdded(false);
            }}
          >
            Build another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-semibold" aria-live="polite">
            {picked} of {TOTAL} cans picked{left > 0 ? `, ${left} to go` : ". Ready."}
          </p>
          <div className="flex gap-4 text-sm font-semibold">
            <button type="button" className="min-h-10 underline underline-offset-4 disabled:opacity-40" disabled={left === 0} onClick={() => setCans(fillRemaining(AVAILABLE_BEERS, cans, TOTAL))}>
              Fill the rest for me
            </button>
            <button type="button" className="min-h-10 underline underline-offset-4 disabled:opacity-40" disabled={picked === 0} onClick={() => setCans({})}>
              Start over
            </button>
          </div>
        </div>
        <CanPicker beers={AVAILABLE_BEERS} value={cans} onChange={setCans} total={TOTAL} idPrefix="mix" />
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[22px] bg-dune px-[10%] pb-[6%] pt-[8%]">
          <SixPack beers={[...list, ...Array(TOTAL - list.length).fill(null)]} title={picked ? "Mix Six" : "Pick six"} className="w-full" />
        </div>
        <div className="mt-5 flex items-center justify-between">
          <p className="text-harbor">Mix-and-match 6-pack</p>
          <p className="font-serif text-[1.6rem]">{money(PRICES.mixSix)}</p>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-driftwood" aria-hidden="true">
          <div className="h-full rounded-full bg-navy transition-[width] duration-300" style={{ width: `${(picked / TOTAL) * 100}%` }} />
        </div>
        <Button size="lg" className="mt-5 w-full" disabled={picked !== TOTAL} onClick={() => { addMixSix(cans); setAdded(true); }}>
          {picked === TOTAL ? `Add Mix Six to cart · ${money(PRICES.mixSix)}` : `Pick ${left} more ${left === 1 ? "can" : "cans"}`}
        </Button>
        <p className="mt-3 text-sm text-slate">
          A single-flavor six-pack is {money(PRICES.sixPack)}.{" "}
          <Link href="/shop#six-packs" className="font-semibold text-navy underline underline-offset-2">
            Shop six-packs
          </Link>
        </p>
      </div>
    </div>
  );
}
