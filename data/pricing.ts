/**
 * ALL PRICES LIVE HERE.
 *
 * Every dollar amount on the site (shop, cart, checkout, memberships,
 * wholesale, savings math) is read from this file. Change a number here and
 * it changes everywhere. All prices are placeholders for the business plan.
 */

import type { KegSize } from "./beers";

/** One-time purchases. */
export const PRICES = {
  /** 6-pack of 12 oz cans, one beer. */
  sixPack: 18.0,
  /** Mix-and-match 6-pack, any 6 cans from beers that are in stock. */
  mixSix: 18.99,
} as const;

/**
 * Kegs and barrels. Pickup or local delivery only.
 * The deposit is refundable when the keg comes back.
 */
export const KEGS: Record<
  KegSize,
  { label: string; shortLabel: string; gallons: number; pints: number; price: number; deposit: number }
> = {
  sixth: { label: "1/6 barrel keg", shortLabel: "1/6 bbl", gallons: 5.2, pints: 41, price: 95, deposit: 50 },
  half: { label: "1/2 barrel keg", shortLabel: "1/2 bbl", gallons: 15.5, pints: 124, price: 250, deposit: 100 },
  barrel: { label: "Full barrel", shortLabel: "Full bbl", gallons: 31, pints: 248, price: 450, deposit: 150 },
};

export const KEG_ORDER: KegSize[] = ["sixth", "half", "barrel"];

/** Delivery and shipping fees. */
export const SHIPPING_RATES = {
  /** Ship to my home: flat rate for each six-pack in the box. */
  flatRatePerSixPack: 12.99,
  /** Local delivery (Myrtle Beach area) for six-packs, per order. */
  localDeliveryFee: 5.0,
  /** Local delivery when the order includes kegs, per order. */
  localKegDeliveryFee: 25.0,
  /** Pickup at the brewery. */
  pickup: 0,
  /** Six-Pack Club members ship free at this many packs per shipment or more. */
  clubFreeShippingMinPacks: 2,
} as const;

/** Six-Pack Club pricing. */
export const CLUB = {
  /** Members pay this much less than the one-time six-pack price. */
  discount: 0.1,
} as const;

/** Member price for one six-pack, rounded to the cent. */
export const CLUB_PACK_PRICE = Math.round(PRICES.sixPack * (1 - CLUB.discount) * 100) / 100;

/**
 * Trade Program volume discounts, based on kegs per month.
 * Keep these sorted from the biggest threshold to the smallest.
 */
export const TRADE_TIERS = [
  { minKegsPerMonth: 10, discount: 0.1, label: "10+ kegs a month" },
  { minKegsPerMonth: 4, discount: 0.05, label: "4 to 9 kegs a month" },
  { minKegsPerMonth: 0, discount: 0, label: "Under 4 kegs a month" },
] as const;

export function tradeDiscountFor(kegsPerMonth: number) {
  return TRADE_TIERS.find((t) => kegsPerMonth >= t.minKegsPerMonth)!;
}

/**
 * Sales tax estimate shown at checkout. Placeholder only: the real rate for
 * Myrtle Beach (state, county and local taxes on beer) must be confirmed
 * before launch.
 */
export const SALES_TAX_RATE = 0.08;
