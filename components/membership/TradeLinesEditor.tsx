"use client";

import { Stepper } from "@/components/ui/Stepper";
import { PlusIcon } from "@/components/ui/icons";
import { AVAILABLE_BEERS, getBeer, type KegSize } from "@/data/beers";
import { KEGS, KEG_ORDER } from "@/data/pricing";
import type { TradeLine } from "@/lib/membership";
import { money } from "@/lib/format";
import { uid } from "@/lib/store";

/** Edit the kegs in one delivery: size, beer and quantity per row. */
export function TradeLinesEditor({ lines, onChange, idPrefix = "tl" }: { lines: TradeLine[]; onChange: (l: TradeLine[]) => void; idPrefix?: string }) {
  const update = (id: string, patch: Partial<TradeLine>) =>
    onChange(
      lines.map((l) => {
        if (l.id !== id) return l;
        const next = { ...l, ...patch };
        if (!getBeer(next.beer)?.kegs.includes(next.size)) next.beer = AVAILABLE_BEERS.find((b) => b.kegs.includes(next.size))!.slug;
        return next;
      }),
    );

  return (
    <div>
      <ul className="space-y-3">
        {lines.map((l, i) => (
          <li key={l.id} className="grid gap-3 rounded-xl border border-driftwood bg-shell p-4 sm:grid-cols-[1fr_1.4fr_auto_auto] sm:items-end">
            <div>
              <label htmlFor={`${idPrefix}-size-${l.id}`} className="mb-1.5 block text-sm font-semibold">
                Keg {i + 1} size
              </label>
              <select id={`${idPrefix}-size-${l.id}`} className="field" value={l.size} onChange={(e) => update(l.id, { size: e.target.value as KegSize })}>
                {KEG_ORDER.map((k) => (
                  <option key={k} value={k}>
                    {KEGS[k].label} ({money(KEGS[k].price)})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor={`${idPrefix}-beer-${l.id}`} className="mb-1.5 block text-sm font-semibold">
                Beer
              </label>
              <select id={`${idPrefix}-beer-${l.id}`} className="field" value={l.beer} onChange={(e) => update(l.id, { beer: e.target.value })}>
                {AVAILABLE_BEERS.filter((b) => b.kegs.includes(l.size)).map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <Stepper value={l.qty} min={1} max={20} label={`keg ${i + 1}`} onChange={(n) => update(l.id, { qty: n })} />
            <button
              type="button"
              className="min-h-11 text-sm font-semibold text-harbor underline underline-offset-4 hover:text-navy disabled:opacity-40"
              disabled={lines.length === 1}
              onClick={() => onChange(lines.filter((x) => x.id !== l.id))}
            >
              Remove<span className="sr-only"> keg {i + 1}</span>
            </button>
          </li>
        ))}
      </ul>
      {new Set(lines.map((l) => `${l.size}:${l.beer}`)).size < lines.length && (
        <p className="mt-2 text-sm text-slate">Rows with the same size and beer will be combined when you save.</p>
      )}
      <button
        type="button"
        className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-btn)] border border-dashed border-slate px-4 text-sm font-semibold hover:border-navy hover:bg-shell"
        onClick={() => {
          const combos = KEG_ORDER.flatMap((size) => AVAILABLE_BEERS.filter((b) => b.kegs.includes(size)).map((b) => ({ size, beer: b.slug })));
          const free = combos.find((c) => !lines.some((l) => l.size === c.size && l.beer === c.beer)) ?? combos[0];
          onChange([...lines, { id: uid("tl-"), ...free, qty: 1 }]);
        }}
      >
        <PlusIcon className="size-4" /> Add another beer or size
      </button>
    </div>
  );
}

export function TradeQuoteBox({ q, scheduleLabel }: { q: ReturnType<typeof import("@/lib/trade").tradeQuote>; scheduleLabel: string }) {
  return (
    <dl className="space-y-2 text-[0.95rem]">
      <div className="flex justify-between">
        <dt className="text-harbor">Kegs per delivery</dt>
        <dd className="font-semibold tabular-nums">{q.kegsPerDelivery}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-harbor">About {q.kegsPerMonth} kegs a month ({scheduleLabel.toLowerCase()})</dt>
        <dd className="font-semibold">{q.tier.discount ? `${Math.round(q.tier.discount * 100)}% off` : "List price"}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-harbor">List price per delivery</dt>
        <dd className="tabular-nums">{money(q.list)}</dd>
      </div>
      {q.discount > 0 && (
        <div className="flex justify-between text-success">
          <dt>Volume discount</dt>
          <dd className="tabular-nums">−{money(q.discount)}</dd>
        </div>
      )}
      <div className="flex justify-between border-t border-driftwood pt-2 text-base font-semibold">
        <dt>Per delivery</dt>
        <dd className="tabular-nums">{money(q.perDelivery)}</dd>
      </div>
      <p className="pt-1 text-sm text-slate">Plus {money(q.deposits)} in refundable keg deposits on the first delivery. After that we swap empties for full kegs.</p>
    </dl>
  );
}
