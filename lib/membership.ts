"use client";

import type { KegSize } from "@/data/beers";
import type { ClubFrequency, ClubPacks, TradeSchedule } from "@/data/memberships";
import type { DeliveryMethod } from "./cart";
import type { Address } from "./types";
import { createStore } from "./store";

export interface ClubMembership {
  id: string;
  status: "active" | "cancelled";
  joinedAt: string;
  name: string;
  email: string;
  packs: ClubPacks;
  frequency: ClubFrequency;
  /** null means "use the brewers' curated mix". */
  mix: Record<string, number> | null;
  delivery: DeliveryMethod;
  address: Address;
  dob: string;
  nextShipment: string;
  skipped: string[];
}

export interface TradeLine {
  id: string;
  size: KegSize;
  beer: string;
  qty: number;
}

export interface TradeAccount {
  id: string;
  status: "active" | "cancelled";
  approvedAt: string;
  business: {
    name: string;
    type: string;
    license: string;
    address: Address;
  };
  contact: { name: string; role: string; email: string; phone: string };
  estimate: string;
  schedule: TradeSchedule;
  lines: TradeLine[];
  nextDelivery: string;
  /** Delivery dates the business chose to skip. */
  skipped: string[];
  listOnMap: boolean;
}

export const membershipStore = createStore<{ club: ClubMembership | null; trade: TradeAccount | null }>(
  "mbb-membership",
  { club: null, trade: null },
);

export const useMembership = () => membershipStore.useStore();

export function updateClub(patch: Partial<ClubMembership>) {
  membershipStore.set((s) => (s.club ? { ...s, club: { ...s.club, ...patch } } : s));
}

export function updateTrade(patch: Partial<TradeAccount>) {
  membershipStore.set((s) => (s.trade ? { ...s, trade: { ...s.trade, ...patch } } : s));
}
