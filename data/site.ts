/**
 * Address, hours and contact details used across the site.
 * The address and phone are fictional, for the business plan. Replace before launch.
 */

export const SITE = {
  name: "Myrtle Beach Brewing Co.",
  shortName: "Myrtle Beach Brewing",
  established: 2026,
  address: {
    street: "1210 Palmetto Grove Way",
    city: "Myrtle Beach",
    state: "SC",
    zip: "29577",
  },
  phone: "(843) 555-0142",
  email: "hello@mbbrewing.example",
  wholesaleEmail: "trade@mbbrewing.example",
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
