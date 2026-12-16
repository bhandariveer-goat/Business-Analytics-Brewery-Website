"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Stepper } from "@/components/ui/Stepper";
import { Note } from "@/components/ui/layout";
import { countPacks, hasKegs, lineDetail, lineTitle, removeLine, setQty, totalsFor, unitDeposit, unitPrice, useCart } from "@/lib/cart";
import { money } from "@/lib/format";
import { useHydrated } from "@/lib/store";
import { SHIPPING_RATES } from "@/data/pricing";
import { LineThumb } from "./LineThumb";

export function CartView() {
  const hydrated = useHydrated();
  const { lines } = useCart();
  const totals = totalsFor(lines, null);
  const kegs = hasKegs(lines);

  if (!hydrated) return <div className="h-64" aria-hidden="true" />;

  if (!lines.length) {
    return (
      <div className="rounded-[var(--radius-card)] border border-driftwood bg-shell px-6 py-14 text-center">
        <h2 className="text-[1.6rem]">Your cart is empty</h2>
        <p className="mx-auto mt-2 max-w-[420px] text-harbor">Start with a six-pack of this season&apos;s beer, or build a Mix Six from everything we have in stock.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/shop">Shop beer</ButtonLink>
          <ButtonLink href="/shop/mix-six" variant="secondary">
            Build a Mix Six
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
      <div>
        <ul className="divide-y divide-driftwood border-y border-driftwood">
          {lines.map((line) => (
            <li key={line.id} className="flex gap-4 py-5">
              <LineThumb line={line} />
              <div className="min-w-0 flex-1">
                <div className="flex justify-between gap-4">
                  <h2 className="font-sans text-base font-semibold leading-snug">{lineTitle(line)}</h2>
                  <p className="shrink-0 font-semibold tabular-nums">{money(unitPrice(line) * line.qty)}</p>
                </div>
                <p className="mt-1 text-sm text-slate">{lineDetail(line)}</p>
                {unitDeposit(line) > 0 && <p className="mt-1 text-sm text-harbor">Refundable deposit: {money(unitDeposit(line) * line.qty)}</p>}
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <Stepper value={line.qty} min={1} max={line.kind === "keg" ? 10 : 24} label={lineTitle(line)} size="sm" onChange={(n) => setQty(line.id, n)} />
                  <button type="button" className="min-h-10 text-sm font-semibold text-harbor underline underline-offset-4 hover:text-navy" onClick={() => removeLine(line.id)}>
                    Remove<span className="sr-only"> {lineTitle(line)}</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/shop" className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">
          Keep shopping
        </Link>
      </div>

      <aside aria-labelledby="summary-title" className="h-fit rounded-[var(--radius-card)] border border-driftwood bg-shell p-6 lg:sticky lg:top-28">
        <h2 id="summary-title" className="text-[1.5rem]">
          Summary
        </h2>
        <dl className="mt-5 space-y-2.5 text-[0.95rem]">
          <div className="flex justify-between">
            <dt className="text-harbor">Subtotal</dt>
            <dd className="font-semibold tabular-nums">{money(totals.subtotal)}</dd>
          </div>
          {totals.deposits > 0 && (
            <div className="flex justify-between">
              <dt className="text-harbor">Keg deposits (refundable)</dt>
              <dd className="font-semibold tabular-nums">{money(totals.deposits)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-harbor">Delivery</dt>
            <dd className="text-harbor">Chosen at checkout</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-harbor">Estimated tax</dt>
            <dd className="font-semibold tabular-nums">{money(totals.tax)}</dd>
          </div>
          <div className="flex justify-between border-t border-driftwood pt-3 text-base">
            <dt className="font-semibold">Total before delivery</dt>
            <dd className="font-semibold tabular-nums">{money(totals.subtotal + totals.deposits + totals.tax)}</dd>
          </div>
        </dl>
        <ButtonLink href="/checkout" size="lg" className="mt-6 w-full">
          Check out
        </ButtonLink>
        <div className="mt-5 space-y-2 text-sm text-harbor">
          {kegs ? (
            <Note>Kegs are pickup or local delivery only, so this order can&apos;t be shipped. To ship six-packs, check them out in a separate order.</Note>
          ) : (
            <p>
              Shipping is {money(SHIPPING_RATES.flatRatePerSixPack)} per six-pack ({countPacks(lines)} in cart). Local delivery is {money(SHIPPING_RATES.localDeliveryFee)}. Pickup is free.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
