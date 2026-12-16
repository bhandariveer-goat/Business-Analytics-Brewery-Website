/**
 * Places that pour or sell our beer, shown on the Find Beer page.
 * Trade Program members are added here. Names are fictional, for the business plan.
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
  { name: "The Salt Line", type: "Bar", area: "Ocean Boulevard, Myrtle Beach", pours: ["low-tide", "satsuma-wit"], format: "Draft", tradeMember: true },
  { name: "Marsh Hen Oyster Bar", type: "Restaurant", area: "Murrells Inlet Marshwalk", pours: ["low-tide", "sea-oats", "clear-day"], format: "Draft and cans", tradeMember: true },
  { name: "Wax Myrtle Golf Club", type: "Golf club", area: "Carolina Forest", pours: ["low-tide", "clear-day"], format: "Cans", tradeMember: true },
  { name: "The Breakwater Hotel", type: "Hotel", area: "North Myrtle Beach", pours: ["sea-oats", "front-porch"], format: "Draft", tradeMember: true },
  { name: "Third Row Tavern", type: "Bar", area: "Conway", pours: ["front-porch", "satsuma-wit"], format: "Draft", tradeMember: false },
  { name: "Surfside Bottle & Bean", type: "Bottle shop", area: "Surfside Beach", pours: ["low-tide", "sea-oats", "front-porch", "clear-day", "satsuma-wit"], format: "Cans", tradeMember: false },
  { name: "Pawleys Pines Grill", type: "Golf club", area: "Pawleys Island", pours: ["low-tide"], format: "Draft and cans", tradeMember: true },
  { name: "Little River Taco Co.", type: "Restaurant", area: "Little River", pours: ["low-tide", "clear-day"], format: "Draft", tradeMember: false },
];
