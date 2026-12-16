/**
 * Membership plans: the Six-Pack Club (for people) and the Trade Program
 * (for bars, restaurants, hotels and golf clubs).
 *
 * Prices and discounts come from /data/pricing.ts.
 */

import { AVAILABLE_BEERS, CORE_BEERS, CURRENT_SEASONAL } from "./beers";
import { CLUB, CLUB_PACK_PRICE, PRICES, SHIPPING_RATES } from "./pricing";

export type ClubFrequency = "monthly" | "bimonthly";
export type ClubPacks = 1 | 2 | 4;

export const CLUB_TIERS: { packs: ClubPacks; name: string; blurb: string }[] = [
  { packs: 1, name: "One six-pack", blurb: "Try every seasonal as it comes out." },
  { packs: 2, name: "Two six-packs", blurb: "Enough for the house and a cookout. Ships free." },
  { packs: 4, name: "Four six-packs", blurb: "For the porch crowd and the fridge in the garage. Ships free." },
];

export const CLUB_FREQUENCIES: { id: ClubFrequency; label: string; perYear: number; short: string }[] = [
  { id: "monthly", label: "Every month", perYear: 12, short: "monthly" },
  { id: "bimonthly", label: "Every other month", perYear: 6, short: "every other month" },
];

export const CLUB_PERKS = [
  `${Math.round(CLUB.discount * 100)}% off the one-time six-pack price on every shipment`,
  "First access to each seasonal release, a week before the public",
  "One free pint at the beer garden every month",
  "Member nights: brewer-led tastings, farm visits and the first pour of each seasonal",
  `Free shipping on ${SHIPPING_RATES.clubFreeShippingMinPacks} or more six-packs per shipment`,
];

/** The default mix for a shipment: about a third seasonal, the rest split across the year-round beers. */
export function curatedMix(packs: number): Record<string, number> {
  const total = packs * 6;
  const seasonal = Math.round(total / 3);
  const rest = total - seasonal;
  const mix: Record<string, number> = { [CURRENT_SEASONAL.slug]: seasonal };
  const per = Math.floor(rest / CORE_BEERS.length);
  let left = rest - per * CORE_BEERS.length;
  for (const beer of CORE_BEERS) {
    mix[beer.slug] = per + (left > 0 ? 1 : 0);
    if (left > 0) left -= 1;
  }
  return mix;
}

export interface ClubQuote {
  packs: number;
  memberSubtotal: number;
  oneTimeSubtotal: number;
  memberShipping: number;
  oneTimeShipping: number;
  savingsPerShipment: number;
}

/** Price of one shipment for a member vs buying the same packs one at a time and shipping them. */
export function clubQuote(packs: number, method: "ship" | "local" | "pickup" = "ship"): ClubQuote {
  const memberSubtotal = round(CLUB_PACK_PRICE * packs);
  const oneTimeSubtotal = round(PRICES.sixPack * packs);
  const freeShip = packs >= SHIPPING_RATES.clubFreeShippingMinPacks;
  let oneTimeShipping = 0;
  if (method === "ship") oneTimeShipping = round(SHIPPING_RATES.flatRatePerSixPack * packs);
  if (method === "local") oneTimeShipping = SHIPPING_RATES.localDeliveryFee;
  const memberShipping = freeShip ? 0 : oneTimeShipping;
  return {
    packs,
    memberSubtotal,
    oneTimeSubtotal,
    memberShipping,
    oneTimeShipping,
    savingsPerShipment: round(oneTimeSubtotal + oneTimeShipping - memberSubtotal - memberShipping),
  };
}

export const CLUB_FAQ = [
  {
    q: "What comes in each shipment?",
    a: `By default you get a mix picked by our brewers: about a third of the cans are the current seasonal and the rest are our year-round beers. Right now that means ${CURRENT_SEASONAL.name}. You can change the mix any time before a shipment goes out.`,
  },
  {
    q: "Can I choose my own cans?",
    a: `Yes. In My Membership you can set exactly how many of each beer you want, as long as it adds up to full six-packs. Beers in the mix right now: ${AVAILABLE_BEERS.map((b) => b.name).join(", ")}.`,
  },
  {
    q: "How does shipping work?",
    a: "Each shipment can be shipped to your home, delivered locally around Myrtle Beach, or picked up at the brewery. Shipped boxes need a signature from an adult 21 or older, so pick an address where someone will be home. We can only ship to certain states, which you'll see at sign-up.",
  },
  {
    q: "Can I skip a month or cancel?",
    a: "Yes. Skip any shipment, change how often you get one, or cancel from My Membership. There's no fee and no minimum number of shipments.",
  },
  {
    q: "How do I use the free pint?",
    a: "Tell your server you're a member and show the email or name on your membership. One pint per member per calendar month, and it doesn't roll over.",
  },
  {
    q: "Can I give a membership as a gift?",
    a: "Not yet online. Call the taproom and we'll set one up for you.",
  },
];

/* ------------------------------------------------------------------ */
/* Trade Program                                                       */
/* ------------------------------------------------------------------ */

export type TradeSchedule = "weekly" | "biweekly" | "monthly";

export const TRADE_SCHEDULES: { id: TradeSchedule; label: string; perMonth: number; days: number }[] = [
  { id: "weekly", label: "Weekly", perMonth: 4, days: 7 },
  { id: "biweekly", label: "Every two weeks", perMonth: 2, days: 14 },
  { id: "monthly", label: "Monthly", perMonth: 1, days: 28 },
];

/** Changes to a delivery close this many days before it arrives. */
export const TRADE_CUTOFF_DAYS = 2;

export const TRADE_BUSINESS_TYPES = [
  "Bar or pub",
  "Restaurant",
  "Hotel or resort",
  "Golf club",
  "Event venue",
  "Retail or bottle shop",
  "Other",
];

export const TRADE_PERKS = [
  "Guaranteed kegs of every seasonal release, set aside before it goes on sale",
  "Free tap handles, table tents and coasters",
  "A listing on our Find Our Beer map, with a link to your place",
  `A standing order you can change up to ${TRADE_CUTOFF_DAYS} days before each delivery`,
];

export const TRADE_FAQ = [
  {
    q: "Who can apply?",
    a: "Any business with a valid South Carolina license to sell beer: bars, restaurants, hotels, golf clubs and event venues. We check the license number before we approve an account.",
  },
  {
    q: "How long does approval take?",
    a: "We plan to review every application within two business days. In this demo, applications are approved right away so you can try the dashboard.",
  },
  {
    q: "How do keg deposits work?",
    a: "Each keg carries a refundable deposit. On a standing order we swap empties for full kegs at each delivery, so you only pay deposits on the kegs you have on hand.",
  },
  {
    q: "What is the delivery area?",
    a: "We deliver kegs ourselves within about 25 miles of the brewery, from Pawleys Island to Little River and inland to Conway. Farther than that, we'll talk about a distributor.",
  },
];

function round(n: number) {
  return Math.round(n * 100) / 100;
}
