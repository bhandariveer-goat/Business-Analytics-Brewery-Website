"use client";

import type { CartLine, DeliveryMethod, Totals } from "./cart";
import type { Address } from "./types";
import { createStore } from "./store";

export interface Order {
  id: string;
  createdAt: string;
  lines: CartLine[];
  totals: Totals;
  method: DeliveryMethod;
  contact: { name: string; email: string; phone: string };
  address?: Address;
  tracking?: string;
  /** ISO dates. For pickup, `etaFrom` is when it's ready. */
  etaFrom: string;
  etaTo: string;
}

export const ordersStore = createStore<{ orders: Order[]; lastId: string | null }>("mbb-orders", {
  orders: [],
  lastId: null,
});

export const useOrders = () => ordersStore.useStore();

export function saveOrder(order: Order) {
  ordersStore.set((s) => ({ orders: [order, ...s.orders], lastId: order.id }));
}

/** Mock order number, e.g. MBB-48213. */
export function orderNumber() {
  return `MBB-${Math.floor(10000 + Math.random() * 89999)}`;
}

/** Mock tracking number in groups of four, clearly not a real carrier format. */
export function trackingNumber(prefix: "SHP" | "LCL") {
  const digits = Array.from({ length: 12 }, () => Math.floor(Math.random() * 10)).join("");
  return `${prefix} ${digits.slice(0, 4)} ${digits.slice(4, 8)} ${digits.slice(8)}`;
}
