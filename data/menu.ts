/**
 * Food menu preview for the Visit page: the sample fall evening menu from the business plan.
 * The menu rotates with the seasons. Beer is on a separate menu.
 */

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  /** Optional farm or source note. */
  source?: string;
  pairsWith?: string;
}

export const MENU: { section: string; note?: string; items: MenuItem[] }[] = [
  {
    section: "Small bites",
    items: [
      { name: "Carolina crab cakes", description: "Lump blue crab, remoulade, lemon.", price: 15, pairsWith: "Watermelon Blueberry" },
      { name: "Classic hush puppies", description: "Stone-ground cornmeal with honey butter.", price: 10, pairsWith: "Low Tide" },
      { name: "Pigs in a blanket", description: "Smoked sausage in buttermilk biscuit dough, grainy mustard.", price: 14, pairsWith: "Front Porch" },
    ],
  },
  {
    section: "Lunch and dinner",
    items: [
      { name: "Southern shrimp and grits", description: "Local shrimp, stone-ground grits, tasso gravy.", price: 25, source: "Shrimp off the boats at Murrells Inlet", pairsWith: "Misty Muscadine" },
      { name: "Pulled pork sandwich", description: "Slow-smoked pork with a spiced apple glaze, slaw, brioche bun.", price: 18, pairsWith: "Fig Jam Nectar" },
      { name: "Mustard-glazed Atlantic salmon", description: "With braised collard greens.", price: 27, pairsWith: "Clear Day" },
    ],
  },
  {
    section: "Desserts",
    items: [
      { name: "Persimmon cobbler", description: "Warm, with a biscuit crust and vanilla ice cream.", price: 10, pairsWith: "Pear Persimmon" },
      { name: "Nutmeg pecan sandies", description: "A plate of buttery pecan cookies.", price: 11 },
      { name: "Key lime cheesecake", description: "Graham crust, whipped cream.", price: 10 },
    ],
  },
  {
    section: "Non-alcoholic drinks",
    items: [
      { name: "Southern sweet tea", description: "Brewed every morning.", price: 4.5 },
      { name: "Berry spritzer", description: "Muddled berries and sparkling water.", price: 4 },
      { name: "Lemonade", description: "Fresh squeezed.", price: 3.5 },
    ],
  },
  {
    section: "For kids",
    note: "Ages 12 and under. Comes with fruit and a lemonade or milk.",
    items: [
      { name: "Grilled cheese", description: "On white or wheat.", price: 8 },
      { name: "Chicken tenders", description: "Hand-breaded, with honey mustard.", price: 9 },
      { name: "Buttered noodles", description: "With parmesan on the side.", price: 7 },
    ],
  },
];
