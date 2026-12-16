"use client";

import { getBeer, type KegSize } from "@/data/beers";
import { KEGS, PRICES, SALES_TAX_RATE, SHIPPING_RATES } from "@/data/pricing";
import { createStore, uid } from "./store";

export type CartLine =
  | { id: string; kind: "six-pack"; beer: string; qty: number }
  | { id: string; kind: "mix-six"; cans: Record<string, number>; qty: number }
  | { id: string; kind: "keg"; size: KegSize; beer: string; qty: number };

export type DeliveryMethod = "ship" | "local" | "pickup";

export const cartStore = createStore<{ lines: CartLine[] }>("mbb-cart", { lines: [] });

export const useCart = () => cartStore.useStore();

const MAX_QTY = 24;

function sameMix(a: Record<string, number>, b: Record<string, number>) {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  for (const k of keys) if ((a[k] ?? 0) !== (b[k] ?? 0)) return false;
  return true;
}

export function addSixPack(beer: string, qty = 1) {
  cartStore.set((s) => {
    const found = s.lines.find((l) => l.kind === "six-pack" && l.beer === beer);
    if (found) return { lines: s.lines.map((l) => (l === found ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l)) };
    return { lines: [...s.lines, { id: uid("sp-"), kind: "six-pack", beer, qty }] };
  });
}

export function addMixSix(cans: Record<string, number>, qty = 1) {
  const clean = Object.fromEntries(Object.entries(cans).filter(([, n]) => n > 0));
  cartStore.set((s) => {
    const found = s.lines.find((l) => l.kind === "mix-six" && sameMix(l.cans, clean));
    if (found) return { lines: s.lines.map((l) => (l === found ? { ...l, qty: Math.min(MAX_QTY, l.qty + qty) } : l)) };
    return { lines: [...s.lines, { id: uid("mx-"), kind: "mix-six", cans: clean, qty }] };
  });
}

export function addKeg(size: KegSize, beer: string, qty = 1) {
  cartStore.set((s) => {
    const found = s.lines.find((l) => l.kind === "keg" && l.beer === beer && l.size === size);
    if (found) return { lines: s.lines.map((l) => (l === found ? { ...l, qty: Math.min(10, l.qty + qty) } : l)) };
    return { lines: [...s.lines, { id: uid("kg-"), kind: "keg", size, beer, qty }] };
  });
}

export function setQty(id: string, qty: number) {
  cartStore.set((s) => ({
    lines: qty <= 0 ? s.lines.filter((l) => l.id !== id) : s.lines.map((l) => (l.id === id ? { ...l, qty: Math.min(l.kind === "keg" ? 10 : MAX_QTY, qty) } : l)),
  }));
}

export function removeLine(id: string) {
  cartStore.set((s) => ({ lines: s.lines.filter((l) => l.id !== id) }));
}

export function clearCart() {
  cartStore.set({ lines: [] });
}

export function unitPrice(line: CartLine) {
  if (line.kind === "six-pack") return PRICES.sixPack;
  if (line.kind === "mix-six") return PRICES.mixSix;
  return KEGS[line.size].price;
}

export function unitDeposit(line: CartLine) {
  return line.kind === "keg" ? KEGS[line.size].deposit : 0;
}

export function lineTitle(line: CartLine) {
  if (line.kind === "six-pack") return `${getBeer(line.beer)?.name ?? line.beer}, 6-pack`;
  if (line.kind === "mix-six") return "Mix-and-match 6-pack";
  return `${getBeer(line.beer)?.name ?? line.beer}, ${KEGS[line.size].label}`;
}

export function lineDetail(line: CartLine) {
  if (line.kind === "six-pack") return "Six 12 oz cans";
  if (line.kind === "mix-six")
    return Object.entries(line.cans)
      .map(([slug, n]) => `${n} × ${getBeer(slug)?.canName.join(" ") ?? slug}`)
      .join(", ");
  const k = KEGS[line.size];
  return `About ${k.gallons} gallons, ${k.pints} pints. Pickup or local delivery only.`;
}

export function countPacks(lines: CartLine[]) {
  return lines.reduce((n, l) => n + (l.kind === "keg" ? 0 : l.qty), 0);
}

export function countItems(lines: CartLine[]) {
  return lines.reduce((n, l) => n + l.qty, 0);
}

export function hasKegs(lines: CartLine[]) {
  return lines.some((l) => l.kind === "keg");
}

export interface Totals {
  subtotal: number;
  deposits: number;
  shipping: number;
  tax: number;
  total: number;
  packs: number;
}

const r2 = (n: number) => Math.round(n * 100) / 100;

export function totalsFor(lines: CartLine[], method: DeliveryMethod | null): Totals {
  const subtotal = r2(lines.reduce((n, l) => n + unitPrice(l) * l.qty, 0));
  const deposits = r2(lines.reduce((n, l) => n + unitDeposit(l) * l.qty, 0));
  const packs = countPacks(lines);
  let shipping = 0;
  if (method === "ship") shipping = r2(packs * SHIPPING_RATES.flatRatePerSixPack);
  if (method === "local") shipping = hasKegs(lines) ? SHIPPING_RATES.localKegDeliveryFee : SHIPPING_RATES.localDeliveryFee;
  const tax = r2(subtotal * SALES_TAX_RATE);
  return { subtotal, deposits, shipping, tax, total: r2(subtotal + deposits + shipping + tax), packs };
}
