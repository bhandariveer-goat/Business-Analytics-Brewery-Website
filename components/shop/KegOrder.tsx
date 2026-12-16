"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SelectField } from "@/components/ui/Field";
import { Stepper } from "@/components/ui/Stepper";
import { CheckIcon } from "@/components/ui/icons";
import { addKeg } from "@/lib/cart";
import { money } from "@/lib/format";
import { KEGS, KEG_ORDER } from "@/data/pricing";
import { AVAILABLE_BEERS, getBeer, type KegSize } from "@/data/beers";

function KegShape({ size }: { size: KegSize }) {
  const h = size === "sixth" ? 44 : size === "half" ? 58 : 70;
  const w = size === "sixth" ? 24 : size === "half" ? 40 : 52;
  const x = (64 - w) / 2;
  const y = 76 - h;
  return (
    <svg viewBox="0 0 64 80" className="h-16 w-auto" aria-hidden="true">
      <rect x={x} y={y} width={w} height={h} rx="5" fill="#C7CCD2" />
      <rect x={x} y={y} width={w} height={h} rx="5" fill="url(#mbb-carrier-shade)" />
      <rect x={x - 1.5} y={y + h * 0.22} width={w + 3} height="3" rx="1.5" fill="#9aa1a9" />
      <rect x={x - 1.5} y={y + h * 0.74} width={w + 3} height="3" rx="1.5" fill="#9aa1a9" />
      <rect x={30} y={y - 4} width="4" height="5" rx="1" fill="#8d949c" />
    </svg>
  );
}

export function KegOrder() {
  const [size, setSize] = useState<KegSize>("sixth");
  const [beerSlug, setBeerSlug] = useState(AVAILABLE_BEERS[0].slug);
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState<string | null>(null);
  const beersForSize = AVAILABLE_BEERS.filter((b) => b.kegs.includes(size));
  const keg = KEGS[size];

  return (
    <div className="rounded-[var(--radius-card)] border border-driftwood bg-shell p-5 sm:p-8">
      <fieldset>
        <legend className="mb-4 text-[0.92rem] font-semibold">Keg size</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {KEG_ORDER.map((k) => {
            const checked = size === k;
            return (
              <label
                key={k}
                className={`flex cursor-pointer flex-col rounded-xl border p-4 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-navy ${
                  checked ? "border-navy shadow-[inset_0_0_0_1px_var(--color-navy)]" : "border-driftwood hover:border-slate"
                }`}
              >
                <input
                  type="radio"
                  name="keg-size"
                  className="sr-only"
                  checked={checked}
                  onChange={() => {
                    setSize(k);
                    setMsg(null);
                    if (!getBeer(beerSlug)?.kegs.includes(k)) setBeerSlug(AVAILABLE_BEERS.find((b) => b.kegs.includes(k))!.slug);
                  }}
                />
                <KegShape size={k} />
                <span className="mt-3 font-semibold">{KEGS[k].label}</span>
                <span className="text-sm text-slate">
                  {KEGS[k].gallons} gal · about {KEGS[k].pints} pints
                </span>
                <span className="mt-3 font-serif text-[1.5rem]">{money(KEGS[k].price)}</span>
                <span className="text-sm text-harbor">+ {money(KEGS[k].deposit)} refundable deposit</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-[1fr_auto] sm:items-end">
        <SelectField id="keg-beer" label="Beer" value={beerSlug} onChange={(e) => { setBeerSlug(e.target.value); setMsg(null); }}>
          {beersForSize.map((b) => (
            <option key={b.slug} value={b.slug}>
              {b.name} ({b.style}, {b.abv.toFixed(1)}%)
            </option>
          ))}
        </SelectField>
        <div>
          <p className="mb-1.5 text-[0.92rem] font-semibold">Quantity</p>
          <Stepper value={qty} onChange={setQty} min={1} max={10} label={`${keg.label}s`} />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-driftwood pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-harbor">
          <p>
            {qty} × {keg.label}: <span className="font-semibold text-navy">{money(keg.price * qty)}</span>
          </p>
          <p>
            Keg deposit, refundable: <span className="font-semibold text-navy">{money(keg.deposit * qty)}</span>
          </p>
        </div>
        <Button
          size="lg"
          onClick={() => {
            addKeg(size, beerSlug, qty);
            setMsg(`Added ${qty} × ${keg.label} of ${getBeer(beerSlug)!.name}.`);
          }}
        >
          Add keg to cart
        </Button>
      </div>
      <div aria-live="polite">
        {msg && (
          <p className="mt-3 flex flex-wrap items-center gap-1.5 text-sm text-success">
            <CheckIcon className="size-4" />
            <span className="font-semibold">{msg}</span>
            <Link href="/cart" className="font-semibold text-navy underline underline-offset-2">
              View cart
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}
