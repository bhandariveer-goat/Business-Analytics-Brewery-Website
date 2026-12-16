/**
 * Food menu preview for the Visit page. Prices are placeholders.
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
    section: "To share",
    items: [
      {
        name: "Boiled peanuts",
        description: "Cajun or plain, a big paper boat of them.",
        price: 6,
        pairsWith: "Low Tide",
      },
      {
        name: "Pimento cheese and crackers",
        description: "Sharp cheddar, roasted peppers, house-made benne seed crackers.",
        price: 9,
      },
      {
        name: "Hush puppies",
        description: "Stone-ground cornmeal with honey butter.",
        price: 8,
        source: "Cornmeal from Long Furrow Grain",
      },
    ],
  },
  {
    section: "Plates",
    items: [
      {
        name: "Shrimp tacos",
        description: "Local shrimp, cabbage slaw, lime crema, corn tortillas.",
        price: 16,
        source: "Shrimp off the boats at Murrells Inlet",
        pairsWith: "Low Tide",
      },
      {
        name: "Smoked pulled pork plate",
        description: "Mustard-vinegar sauce, two sides, cornbread.",
        price: 18,
        pairsWith: "Front Porch",
      },
      {
        name: "Garden grain bowl",
        description: "Carolina Gold rice, roasted vegetables from the week's farm box, herb dressing.",
        price: 15,
        source: "Vegetables from this week's farm box",
      },
      {
        name: "Pimento cheese burger",
        description: "Two smashed patties, fried green tomato, brioche bun, fries.",
        price: 17,
        pairsWith: "Sea Oats",
      },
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
