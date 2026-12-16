"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox, RadioCard } from "@/components/ui/Field";
import { getBeer } from "@/data/beers";
import { TRADE_SCHEDULES, type TradeSchedule } from "@/data/memberships";
import { KEGS } from "@/data/pricing";
import { formatDate } from "@/lib/dates";
import { money } from "@/lib/format";
import { updateTrade, type TradeAccount, type TradeLine } from "@/lib/membership";
import { cutoffFor, mergeLines, nextTradeDelivery, tradeQuote } from "@/lib/trade";
import { useNow } from "@/lib/store";
import { Card, CardHeader, ConfirmCancel, Saved } from "./DashboardParts";
import { TradeLinesEditor, TradeQuoteBox } from "./TradeLinesEditor";

export function TradePanel({ trade }: { trade: TradeAccount }) {
  const [editing, setEditing] = useState<null | "kegs" | "schedule">(null);
  const [draft, setDraft] = useState<TradeLine[]>(trade.lines);
  const [schedule, setSchedule] = useState<TradeSchedule>(trade.schedule);
  const [saved, setSaved] = useState<string | null>(null);
  const now = useNow();
  const sched = TRADE_SCHEDULES.find((s) => s.id === trade.schedule)!;
  const next = new Date(trade.nextDelivery);
  const cutoff = cutoffFor(next);
  const locked = now > cutoff.getTime();
  const q = tradeQuote(trade.lines, trade.schedule);
  const hoursLeft = Math.max(0, Math.round((cutoff.getTime() - now) / 3600000));

  if (trade.status !== "active") {
    return (
      <Card>
        <CardHeader eyebrow="Trade Program" title="Standing order cancelled" />
        <p className="mt-3 text-harbor">{trade.business.name} has no deliveries scheduled. Your account and settings are saved.</p>
        <Button className="mt-6" onClick={() => { updateTrade({ status: "active" }); setSaved("Standing order restarted."); }}>
          Restart standing order
        </Button>
      </Card>
    );
  }

  return (
    <div className="space-y-5">
      <div aria-live="polite">{saved && <Saved text={saved} onClose={() => setSaved(null)} />}</div>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <CardHeader eyebrow={`Trade Program · ${trade.business.name}`} title={`Next delivery: ${formatDate(next)}`} />
          <span className={`rounded-full px-3 py-1 text-sm font-semibold ${locked ? "bg-dune text-harbor" : "bg-[#e9f3ec] text-success"}`}>
            {locked ? "Locked for delivery" : `Open for changes, ${hoursLeft > 48 ? `${Math.round(hoursLeft / 24)} days` : `${hoursLeft} hours`} left`}
          </span>
        </div>
        <p className="mt-2 text-harbor">
          Changes close {formatDate(cutoff, { weekday: "long", month: "long", day: "numeric", hour: "numeric" })}. {sched.label} deliveries to {trade.business.address.line1}, {trade.business.address.city}.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h4 className="font-semibold">In this delivery</h4>
            <ul className="mt-3 divide-y divide-driftwood border-y border-driftwood">
              {trade.lines.map((l) => (
                <li key={l.id} className="flex items-center justify-between gap-4 py-3">
                  <span className="flex items-center gap-3">
                    <span className="size-3 rounded-full" style={{ background: getBeer(l.beer)?.colors.band }} aria-hidden="true" />
                    {l.qty} × {KEGS[l.size].label}, {getBeer(l.beer)?.name}
                  </span>
                  <span className="tabular-nums text-harbor">{money(KEGS[l.size].price * l.qty)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button variant="secondary" disabled={locked} onClick={() => { setDraft(trade.lines); setEditing("kegs"); }}>
                Change kegs
              </Button>
              <Button
                variant="secondary"
                disabled={locked}
                onClick={() => {
                  const nd = nextTradeDelivery(next, trade.schedule);
                  updateTrade({ nextDelivery: nd.toISOString(), skipped: [...trade.skipped, trade.nextDelivery] });
                  setSaved(`Skipped ${formatDate(next, { month: "long", day: "numeric" })}. Next delivery is ${formatDate(nd, { month: "long", day: "numeric" })}.`);
                }}
              >
                Skip this delivery
              </Button>
              {trade.skipped.length > 0 && (
                <Button
                  variant="quiet"
                  onClick={() => {
                    const last = trade.skipped[trade.skipped.length - 1];
                    updateTrade({ nextDelivery: last, skipped: trade.skipped.slice(0, -1) });
                    setSaved(`Un-skipped. Next delivery is ${formatDate(last, { month: "long", day: "numeric" })}.`);
                  }}
                >
                  Undo skip
                </Button>
              )}
            </div>
          </div>
          <div className="rounded-xl bg-dune p-5">
            <TradeQuoteBox q={q} scheduleLabel={sched.label} />
          </div>
        </div>

        {editing === "kegs" && (
          <div className="mt-6 border-t border-driftwood pt-6">
            <h4 className="mb-1 font-semibold">Kegs for {formatDate(next, { month: "long", day: "numeric" })} and after</h4>
            <p className="mb-4 text-sm text-slate">Saved changes apply to this delivery and every one after it, until you change them again.</p>
            <TradeLinesEditor lines={draft} onChange={setDraft} idPrefix="dash" />
            <div className="mt-4 rounded-xl bg-dune p-5">
              <TradeQuoteBox q={tradeQuote(draft, trade.schedule)} scheduleLabel={sched.label} />
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button onClick={() => { updateTrade({ lines: mergeLines(draft) }); setEditing(null); setSaved("Kegs updated."); }}>Save kegs</Button>
              <Button variant="secondary" onClick={() => setEditing(null)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Card>

      <Card>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-[1.3rem]">Delivery schedule</h3>
            {editing !== "schedule" && <p className="mt-1 text-harbor">{sched.label}, on Tuesdays</p>}
          </div>
          {editing !== "schedule" && (
            <Button size="sm" variant="secondary" onClick={() => { setSchedule(trade.schedule); setEditing("schedule"); }}>
              Change<span className="sr-only"> delivery schedule</span>
            </Button>
          )}
        </div>
        {editing === "schedule" && (
          <div className="mt-5 space-y-5">
            <fieldset className="grid gap-3 sm:grid-cols-3">
              <legend className="sr-only">Schedule</legend>
              {TRADE_SCHEDULES.map((s) => {
                const sq = tradeQuote(trade.lines, s.id);
                return (
                  <RadioCard key={s.id} name="dash-sched" value={s.id} checked={schedule === s.id} onChange={() => setSchedule(s.id)} title={s.label} description={`${sq.kegsPerMonth} kegs a month · ${sq.tier.discount ? `${Math.round(sq.tier.discount * 100)}% off` : "list price"}`} />
                );
              })}
            </fieldset>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => { updateTrade({ schedule }); setEditing(null); setSaved("Schedule updated."); }}>Save schedule</Button>
              <Button variant="secondary" onClick={() => setEditing(null)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Card>

      <Card>
        <h3 className="text-[1.3rem]">Account</h3>
        <dl className="mt-4 grid gap-4 text-[0.95rem] sm:grid-cols-2">
          <div>
            <dt className="text-slate">Business</dt>
            <dd className="font-semibold">
              {trade.business.name} · {trade.business.type}
            </dd>
          </div>
          <div>
            <dt className="text-slate">Permit #</dt>
            <dd className="font-semibold">{trade.business.license}</dd>
          </div>
          <div>
            <dt className="text-slate">Contact</dt>
            <dd className="font-semibold">
              {trade.contact.name}
              {trade.contact.role && `, ${trade.contact.role}`}
            </dd>
            <dd className="text-harbor">{trade.contact.email}</dd>
          </div>
          <div>
            <dt className="text-slate">Approved</dt>
            <dd className="font-semibold">{formatDate(trade.approvedAt, { month: "long", day: "numeric", year: "numeric" })}</dd>
          </div>
        </dl>
        <div className="mt-5 border-t border-driftwood pt-5">
          <Checkbox
            id="dash-map"
            checked={trade.listOnMap}
            onChange={(v) => { updateTrade({ listOnMap: v }); setSaved(v ? "You're listed on the Find Our Beer map." : "Removed from the Find Our Beer map."); }}
            label="List us on the Find Our Beer map"
            hint="Your name, area and what you pour."
          />
        </div>
      </Card>

      <ConfirmCancel what="Trade standing order" detail="No more deliveries after today. Kegs you have stay with you until we pick them up." onConfirm={() => updateTrade({ status: "cancelled" })} />
    </div>
  );
}
