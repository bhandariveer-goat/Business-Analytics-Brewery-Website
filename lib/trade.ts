import { KEGS, tradeDiscountFor } from "@/data/pricing";
import { TRADE_CUTOFF_DAYS, TRADE_SCHEDULES, type TradeSchedule } from "@/data/memberships";
import type { TradeLine } from "./membership";
import { addDays } from "./dates";

const r2 = (n: number) => Math.round(n * 100) / 100;

export function tradeQuote(lines: TradeLine[], schedule: TradeSchedule) {
  const perMonth = TRADE_SCHEDULES.find((s) => s.id === schedule)!.perMonth;
  const kegsPerDelivery = lines.reduce((n, l) => n + l.qty, 0);
  const kegsPerMonth = kegsPerDelivery * perMonth;
  const tier = tradeDiscountFor(kegsPerMonth);
  const list = r2(lines.reduce((n, l) => n + KEGS[l.size].price * l.qty, 0));
  const discount = r2(list * tier.discount);
  const deposits = r2(lines.reduce((n, l) => n + KEGS[l.size].deposit * l.qty, 0));
  return { kegsPerDelivery, kegsPerMonth, tier, list, discount, perDelivery: r2(list - discount), deposits };
}

/** Kegs go out on Tuesdays. The first delivery is the first Tuesday at least 4 days away. */
export function firstTradeDelivery(from = new Date()) {
  let d = addDays(new Date(from.getFullYear(), from.getMonth(), from.getDate()), 4);
  while (d.getDay() !== 2) d = addDays(d, 1);
  return d;
}

export function nextTradeDelivery(current: Date, schedule: TradeSchedule) {
  return addDays(current, TRADE_SCHEDULES.find((s) => s.id === schedule)!.days);
}

export function cutoffFor(delivery: Date) {
  const c = addDays(delivery, -TRADE_CUTOFF_DAYS);
  c.setHours(17, 0, 0, 0);
  return c;
}

/** Combine rows with the same size and beer, keeping the first row's id. */
export function mergeLines(lines: TradeLine[]): TradeLine[] {
  const out: TradeLine[] = [];
  for (const l of lines) {
    const same = out.find((o) => o.size === l.size && o.beer === l.beer);
    if (same) same.qty += l.qty;
    else out.push({ ...l });
  }
  return out;
}
