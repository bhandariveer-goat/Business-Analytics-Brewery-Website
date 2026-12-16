/**
 * Where we ship, and where we deliver locally.
 *
 * IMPORTANT: Alcohol shipping laws vary by state, and they change. Some states
 * ban direct-to-consumer beer shipping outright, some require a shipper's
 * permit, and carriers have their own rules (licensed shipper agreements,
 * adult signature). The SHIPPABLE_STATES list below is a placeholder picked so
 * the demo checkout can be tested. It is NOT a statement of where beer can
 * legally be shipped. It must be checked against current state law (and the
 * carrier's alcohol shipping policy) before any real launch.
 *
 * Shipping rates are in /data/pricing.ts.
 */

export const US_STATES: { code: string; name: string }[] = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "DC", name: "District of Columbia" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" },
];

/**
 * PLACEHOLDER LIST. See the note at the top of this file.
 * Must be verified against each state's alcohol shipping law before launch.
 */
export const SHIPPABLE_STATES: string[] = [
  "SC",
  "NC",
  "GA",
  "VA",
  "DC",
  "OH",
  "NH",
  "VT",
  "OR",
  "WA",
  "NE",
  "ND",
];

export function canShipTo(stateCode: string): boolean {
  return SHIPPABLE_STATES.includes(stateCode);
}

export function stateName(code: string): string {
  return US_STATES.find((s) => s.code === code)?.name ?? code;
}

/** Local delivery reaches about this far from the brewery. */
export const LOCAL_DELIVERY_RADIUS_MILES = 25;

/**
 * ZIP codes we treat as "within about 25 miles" for local delivery.
 * Approximate, for the demo. Replace with a real radius check later.
 */
export const LOCAL_DELIVERY_ZIPS: string[] = [
  "29572", // Myrtle Beach
  "29575", // Surfside Beach
  "29576", // Murrells Inlet
  "29577", // Myrtle Beach
  "29578", // Myrtle Beach
  "29579", // Myrtle Beach / Carolina Forest
  "29582", // North Myrtle Beach
  "29587", // Myrtle Beach
  "29588", // Myrtle Beach / Socastee
  "29526", // Conway
  "29527", // Conway
  "29566", // Little River
  "29568", // Longs
  "29585", // Pawleys Island
];

export function inLocalDeliveryArea(zip: string): boolean {
  return LOCAL_DELIVERY_ZIPS.includes(zip.trim().slice(0, 5));
}

/** Business days from order to doorstep, used for the estimate on the confirmation page. */
export const TRANSIT_DAYS = {
  ship: { min: 3, max: 5 },
  local: { min: 1, max: 2 },
  pickupReadyHours: 24,
} as const;
