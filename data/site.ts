/**
 * Address, hours and contact details used across the site.
 * The address and phone are fictional, for the business plan. Replace before launch.
 */

export const SITE = {
  name: "Same Table Brewing Co.",
  shortName: "Same Table",
  location: "Myrtle Beach",
  established: 2026,
  address: {
    street: "1210 Palmetto Grove Way",
    city: "Myrtle Beach",
    state: "SC",
    zip: "29577",
  },
  phone: "(843) 555-0142",
  email: "myrtlebeach@sametable.example",
  wholesaleEmail: "trade@sametable.example",
  /** Opening hours. Kids are welcome in the garden until `familyHoursEnd`. */
  hours: [
    { days: "Monday to Thursday", open: "11 a.m.", close: "9 p.m." },
    { days: "Friday and Saturday", open: "11 a.m.", close: "11 p.m." },
    { days: "Sunday", open: "11 a.m.", close: "8 p.m." },
  ],
  kitchenCloses: "One hour before closing",
  familyHoursEnd: "9 p.m.",
  pickupHours: "Pickup counter: every day from noon until closing",
};

export function fullAddress() {
  const a = SITE.address;
  return `${a.street}, ${a.city}, ${a.state} ${a.zip}`;
}

/** Mission statements, word for word from the business plan. */
export const MISSION = {
  company:
    "At Same Table, we make good beer and an even better place to enjoy it. Every taproom is built for the city that it serves. We source local ingredients, cook regional food, and treat every guest as if they were a regular. Everyone gets a seat at the same table.",
  myrtleBeach:
    "Same Table Myrtle Beach brews seasonal beer from Carolina grain and fruit from small regional farms. We serve Carolina food in a relaxed garden built for every age. Stay as long as you like, bring whomever you want, and leave with a new favorite.",
};

/** Our other taprooms. Myrtle Beach is the fourth. */
export const LOCATIONS = [
  {
    city: "Denver, Colorado",
    opened: 2021,
    body: "Our first taproom, in one of the most competitive craft beer markets in the country. Denver is where we learned to brew consistently and where we built our first group of regulars.",
  },
  {
    city: "Portland, Maine",
    opened: 2023,
    body: "Portland pushed us toward regional cooking with locally grown ingredients and menus that change with the seasons.",
  },
  {
    city: "San Diego, California",
    opened: 2024,
    body: "A quieter, more grown-up taproom for San Diego's retiree community. It's where we worked out what affordable luxury means to us.",
  },
  {
    city: "Myrtle Beach, South Carolina",
    opened: 2026,
    body: "Our newest taproom, in the Grand Strand's renovated coastal district, with a garden built for every age.",
  },
];

/**
 * The leadership team. First names only on the public site.
 * Add last names here if the whole team agrees.
 */
export const TEAM = [
  { name: "Maddie", role: "Chief Executive Officer" },
  { name: "Efehan", role: "Chief Operating Officer" },
  { name: "Maia", role: "Chief Financial Officer" },
  { name: "Veer", role: "Chief Marketing Officer" },
  { name: "Benji", role: "Head of Human Resources" },
  { name: "William", role: "In-House Manager" },
];

/** Where the beer is brewed. The Myrtle Beach taproom serves it; these sites make it. */
export const BREWING_SITES = ["Greer", "Barnwell", "Newberry"];
