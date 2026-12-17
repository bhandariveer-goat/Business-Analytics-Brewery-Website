/**
 * Places that pour or sell our beer, shown on the Find Beer page.
 * Trade Program members are added here. Names are fictional, for the business plan.
 * The five statewide bars stand in for the five bars named in the plan, which each
 * take about three barrels a month. Use real names only once a bar agrees to be listed.
 */

export interface Account {
  name: string;
  type: "Bar" | "Restaurant" | "Golf club" | "Hotel" | "Bottle shop";
  area: string;
  pours: string[];
  /** On tap, in cans, or both. */
  format: "Draft" | "Cans" | "Draft and cans";
  tradeMember: boolean;
}

export const ACCOUNTS: Account[] = [
  { name: "The Salt Line", type: "Bar", area: "Ocean Boulevard, Myrtle Beach", pours: ["low-tide", "pear-persimmon"], format: "Draft", tradeMember: true },
  { name: "Marsh Hen Oyster Bar", type: "Restaurant", area: "Murrells Inlet Marshwalk", pours: ["low-tide", "sea-oats", "clear-day"], format: "Draft and cans", tradeMember: true },
  { name: "Wax Myrtle Golf Club", type: "Golf club", area: "Carolina Forest", pours: ["low-tide", "clear-day"], format: "Cans", tradeMember: true },
  { name: "The Breakwater Hotel", type: "Hotel", area: "North Myrtle Beach", pours: ["sea-oats", "front-porch"], format: "Draft", tradeMember: true },
  { name: "Third Row Tavern", type: "Bar", area: "Conway", pours: ["front-porch", "pear-persimmon"], format: "Draft", tradeMember: false },
  { name: "Surfside Bottle & Bean", type: "Bottle shop", area: "Surfside Beach", pours: ["low-tide", "sea-oats", "front-porch", "clear-day", "pear-persimmon"], format: "Cans", tradeMember: false },
  { name: "Pawleys Pines Grill", type: "Golf club", area: "Pawleys Island", pours: ["low-tide"], format: "Draft and cans", tradeMember: true },
  { name: "Little River Taco Co.", type: "Restaurant", area: "Little River", pours: ["low-tide", "clear-day"], format: "Draft", tradeMember: false },
  { name: "Reedy Falls Taproom", type: "Bar", area: "Greenville, SC", pours: ["low-tide", "sea-oats", "front-porch"], format: "Draft", tradeMember: true },
  { name: "Congaree Draft House", type: "Bar", area: "Columbia, SC", pours: ["low-tide", "front-porch", "pear-persimmon"], format: "Draft", tradeMember: true },
  { name: "Cobblestone Tap", type: "Bar", area: "Charleston, SC", pours: ["sea-oats", "freezing-winter-mint"], format: "Draft", tradeMember: true },
  { name: "Sea Pines Pour House", type: "Bar", area: "Hilton Head Island, SC", pours: ["low-tide", "clear-day"], format: "Draft", tradeMember: true },
  { name: "Pee Dee Wine & Tap", type: "Bar", area: "Florence, SC", pours: ["front-porch", "pear-persimmon"], format: "Draft", tradeMember: true },
];
