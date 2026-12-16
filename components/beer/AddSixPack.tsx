"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Stepper } from "@/components/ui/Stepper";
import { CheckIcon } from "@/components/ui/icons";
import { addKeg, addSixPack } from "@/lib/cart";
import { money } from "@/lib/format";
import { KEGS, KEG_ORDER, PRICES } from "@/data/pricing";
import type { Beer, KegSize } from "@/data/beers";

function Added({ text }: { text: string }) {
  return (
    <p role="status" className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-success">
      <CheckIcon className="size-4" />
      <span className="font-semibold">{text}</span>
      <Link href="/cart" className="font-semibold text-navy underline underline-offset-2">
        View cart
      </Link>
    </p>
  );
}

/** Compact "add one six-pack" button for feature sections. */
export function AddSixPackButton({ beer, className = "" }: { beer: Beer; className?: string }) {
  const [added, setAdded] = useState(0);
  return (
    <div className={className}>
      <Button
        size="lg"
        onClick={() => {
          addSixPack(beer.slug, 1);
          setAdded((n) => n + 1);
        }}
      >
        Add a six-pack · {money(PRICES.sixPack)}
      </Button>
      <div aria-live="polite">{added > 0 && <Added text={`Added ${added === 1 ? "a six-pack" : `${added} six-packs`} to your cart.`} />}</div>
    </div>
  );
}

/** Six-pack and keg purchase box on the beer detail page. */
export function BuyBox({ beer }: { beer: Beer }) {
  const [format, setFormat] = useState<"six" | KegSize>("six");
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState<string | null>(null);
  const isKeg = format !== "six";
  const price = isKeg ? KEGS[format].price : PRICES.sixPack;
  const options: ("six" | KegSize)[] = ["six", ...KEG_ORDER.filter((k) => beer.kegs.includes(k))];

  return (
    <div className="rounded-[var(--radius-card)] border border-driftwood bg-shell p-5 sm:p-6">
      <fieldset>
        <legend className="mb-3 text-[0.92rem] font-semibold">Format</legend>
        <div className="grid gap-2">
          {options.map((o) => {
            const label = o === "six" ? "6-pack of 12 oz cans" : KEGS[o].label;
            const sub = o === "six" ? "Ship, local delivery or pickup" : `${KEGS[o].gallons} gal, about ${KEGS[o].pints} pints · pickup or local delivery`;
            const p = o === "six" ? PRICES.sixPack : KEGS[o].price;
            const checked = format === o;
            return (
              <label
                key={o}
                className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy ${checked ? "border-navy shadow-[inset_0_0_0_1px_var(--color-navy)]" : "border-driftwood hover:border-slate"}`}
              >
                <input
                  type="radio"
                  name={`format-${beer.slug}`}
                  className="sr-only"
                  checked={checked}
                  onChange={() => {
                    setFormat(o);
                    setQty(1);
                    setMsg(null);
                  }}
                />
                <span aria-hidden="true" className={`grid size-5 shrink-0 place-items-center rounded-full border ${checked ? "border-navy" : "border-slate"}`}>
                  {checked && <span className="size-2.5 rounded-full bg-navy" />}
                </span>
                <span className="flex-1">
                  <span className="block font-semibold">{label}</span>
                  <span className="block text-sm text-slate">{sub}</span>
                </span>
                <span className="font-semibold tabular-nums">{money(p)}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
      {isKeg && (
        <p className="mt-3 text-sm text-harbor">
          Plus a refundable keg deposit of {money(KEGS[format].deposit)}, returned when the keg comes back.
        </p>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Stepper value={qty} onChange={setQty} min={1} max={isKeg ? 10 : 24} label={beer.name} />
        <Button
          size="lg"
          className="flex-1"
          onClick={() => {
            if (isKeg) addKeg(format, beer.slug, qty);
            else addSixPack(beer.slug, qty);
            setMsg(`Added ${qty} × ${isKeg ? KEGS[format].label : "6-pack"} to your cart.`);
          }}
        >
          Add to cart · {money(price * qty)}
        </Button>
      </div>
      <div aria-live="polite">{msg && <Added text={msg} />}</div>
    </div>
  );
}
