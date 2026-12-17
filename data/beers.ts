/**
 * Every beer on the site comes from this file.
 *
 * To add or change a beer, edit the BEERS list below. The can label, the
 * six-pack carrier, the beer grid, the detail page and the shop all read from
 * here, so you only change it once.
 *
 * Farm names are fictional stand-ins for the business plan. To use a real
 * partner, change `farm.name` and `farm.location` on that beer. Seasonal beers
 * carry the farm name in their full name, so update `name` too.
 * Real candidate farms are listed in docs/farm-partners.md.
 */

export type Season = "winter" | "spring" | "summer" | "fall";

export type Illustration =
  | "satsuma"
  | "strawberry"
  | "watermelon"
  | "apple"
  | "pear"
  | "mint"
  | "berries"
  | "peach"
  | "fig"
  | "grapes"
  | "wave"
  | "seaOats"
  | "sunset"
  | "sun";

export type KegSize = "sixth" | "half" | "barrel";

export interface Beer {
  slug: string;
  /** Full name used in lists, the cart and page titles. */
  name: string;
  /** One or two lines printed large on the can. */
  canName: string[];
  style: string;
  /** Short style line for the can, printed in small capitals. */
  canStyle: string;
  abv: number;
  category: "core" | "seasonal";
  season?: Season;
  /** Shown under the name, e.g. "Year-round" or "December to February". */
  availability: string;
  /** The one-line tasting note used on cards. */
  tagline: string;
  description: string[];
  farm: {
    name: string;
    /** What the farm grows for this beer. */
    crop: string;
    location: string;
  };
  pairings: string[];
  styleNote: { title: string; body: string };
  /** Keg sizes this beer comes in. Every beer comes in six-packs. */
  kegs: KegSize[];
  colors: {
    /** Color band on the can and the carrier. */
    band: string;
    /** Darker version of the accent, safe for small text on sand. */
    ink: string;
    /** Main and second color of the illustration. */
    illo: string;
    illo2: string;
  };
  illustration: Illustration;
}

/**
 * The seasonal beer that is on tap and in the shop right now.
 * Change this four times a year. Everything else follows from it.
 */
export const CURRENT_SEASON: Season = "winter";

export const SEASONS: Record<
  Season,
  { label: string; months: string; fruit: string }
> = {
  winter: { label: "Winter", months: "December to February", fruit: "Pear, persimmon and mint" },
  spring: { label: "Spring", months: "March to May", fruit: "Spring berries" },
  summer: { label: "Summer", months: "June to August", fruit: "Watermelon and peach" },
  fall: { label: "Fall", months: "September to November", fruit: "Fig and muscadine" },
};

export const SEASON_ORDER: Season[] = ["winter", "spring", "summer", "fall"];

export const BEERS: Beer[] = [
  {
    slug: "low-tide",
    name: "Low Tide",
    canName: ["Low Tide"],
    style: "Rice Lager",
    canStyle: "Rice Lager",
    abv: 4.2,
    category: "core",
    availability: "Year-round",
    tagline: "Crisp and light, brewed with Carolina Gold rice.",
    description: [
      "Low Tide is the beer we expect to pour the most. About a fifth of the grain is Carolina Gold, an heirloom rice grown in the Lowcountry since the late 1600s. The rice keeps the body light and the finish dry.",
      "It spends four weeks cold in the tank before we can it. That long rest is where the clean, cracker-like taste comes from. Good after 18 holes, a long drive down Highway 17, or a day on the sand.",
    ],
    farm: {
      name: "Tidewater Bend Farm",
      crop: "Carolina Gold rice",
      location: "Georgetown County, South Carolina",
    },
    pairings: ["Fried flounder basket", "Shrimp tacos", "Boiled peanuts"],
    styleNote: {
      title: "About rice lagers",
      body: "Brewers have added rice to lagers for more than a century to lighten the body. Lagers ferment cold and slow with a yeast that makes very few fruity flavors, then rest for weeks. The result is a clean beer where small details, like the grain, are easy to taste.",
    },
    kegs: ["sixth", "half", "barrel"],
    colors: { band: "#3C7593", ink: "#2E5C74", illo: "#3C7593", illo2: "#13294B" },
    illustration: "wave",
  },
  {
    slug: "sea-oats",
    name: "Sea Oats",
    canName: ["Sea Oats"],
    style: "Hazy IPA",
    canStyle: "Hazy IPA",
    abv: 6.5,
    category: "core",
    availability: "Year-round",
    tagline: "Mango, orange peel and a little pine, with a soft finish.",
    description: [
      "We add most of the hops after the boil, so you get their fruit and smell with less of the bitterness. Oats and wheat from our grain farm give it a round body and the haze.",
      "It's named for the tall grass that holds our dunes together. Sea oats are protected by state law, so please admire them from the boardwalk and enjoy these instead.",
    ],
    farm: {
      name: "Long Furrow Grain",
      crop: "Oats and wheat",
      location: "Marion County, South Carolina",
    },
    pairings: [
      "Pimento cheese burger",
      "Hot chicken sandwich",
      "Grilled wings with Carolina gold sauce",
    ],
    styleNote: {
      title: "About hazy IPAs",
      body: "A hazy IPA is cloudy on purpose. Oats and wheat add proteins that keep it hazy and soft, and hops added late bring tropical fruit aromas without a sharp bitter bite. Hop aroma fades over a few weeks, so we print a canned-on date on every can.",
    },
    kegs: ["sixth", "half", "barrel"],
    colors: { band: "#8A9A6A", ink: "#5E6B44", illo: "#C9A75A", illo2: "#5E6B44" },
    illustration: "seaOats",
  },
  {
    slug: "front-porch",
    name: "Front Porch",
    canName: ["Front", "Porch"],
    style: "Honey Amber Ale",
    canStyle: "Honey Amber",
    abv: 5.4,
    category: "core",
    availability: "Year-round",
    tagline: "Toasted bread and caramel, a dry finish and a little local honey.",
    description: [
      "A copper-colored ale for cooler evenings in the garden. We add wildflower honey late in the boil. The yeast eats most of the sugar, so the beer isn't sweet, but the honey leaves a light floral note at the end.",
      "It's the one we'd pour with anything that came off the smoker.",
    ],
    farm: {
      name: "Saltmarsh Apiary",
      crop: "Wildflower honey",
      location: "Horry County, South Carolina",
    },
    pairings: ["Smoked pulled pork", "Brisket plate", "Grilled sausage and peppers"],
    styleNote: {
      title: "About amber ales",
      body: "Amber ales get their color and toasty taste from caramel malts, which are kilned until the sugars inside darken. They sit between a pale ale and a brown ale: more malt than hops, still easy to drink.",
    },
    kegs: ["sixth", "half", "barrel"],
    colors: { band: "#9A4F2C", ink: "#8A4526", illo: "#D9782D", illo2: "#9A4F2C" },
    illustration: "sunset",
  },
  {
    slug: "clear-day",
    name: "Clear Day",
    canName: ["Clear Day"],
    style: "Non-Alcoholic Pale Ale",
    canStyle: "Non-Alcoholic Pale",
    abv: 0.4,
    category: "core",
    availability: "Year-round",
    tagline: "Bright and hoppy, under 0.5% ABV, so the driver gets one too.",
    description: [
      "Clear Day is for the designated driver, the 7 a.m. tee time, and anyone taking a night off. We brew it like a pale ale, use a yeast that makes very little alcohol, and dry-hop it for a lemon-peel smell.",
      "It's still a beer, made from malt, hops and yeast, so at the taproom we serve it to guests 21 and up.",
    ],
    farm: {
      name: "Two Pines Malt Farm",
      crop: "Malting barley",
      location: "Dillon County, South Carolina",
    },
    pairings: ["Grilled shrimp salad", "Fish tacos", "Hush puppies"],
    styleNote: {
      title: "About non-alcoholic beer",
      body: "In the US, a malt beverage under 0.5% alcohol by volume can be labeled non-alcoholic. Brewers get there either by removing alcohol after brewing or by fermenting with yeast that makes very little of it. We use the second method, which keeps more of the malt flavor.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#A8C9D4", ink: "#2E5C74", illo: "#E0A93A", illo2: "#13294B" },
    illustration: "sun",
  },
  {
    slug: "pear-persimmon",
    name: "Pear Persimmon",
    canName: ["Pear", "Persimmon"],
    style: "Winter Ale with Pears and Persimmons",
    canStyle: "Winter Fruit Ale",
    abv: 6.0,
    category: "seasonal",
    season: "winter",
    availability: "December to February",
    tagline: "Ripe pear, honeyed persimmon and a warm, malty finish.",
    description: [
      "American persimmons grow wild across the Carolinas and only turn sweet after the first frost, which makes them one of the few fruits worth picking in December. We pair them with late pears from the same orchard.",
      "The base is a copper ale with a little more malt than usual, so it drinks warm without being heavy. Good next to the fire pits on a cold night in the garden.",
    ],
    farm: {
      name: "Black Creek Orchard",
      crop: "Persimmons and pears",
      location: "Darlington County, South Carolina",
    },
    pairings: ["Persimmon cobbler", "Pulled pork sandwich with spiced apple glaze", "Carolina crab cakes"],
    styleNote: {
      title: "About winter fruit ales",
      body: "Winter ales are usually a bit stronger and maltier than summer beers, with toasty, caramel flavors that fit cold weather. Adding fruit late keeps its aroma bright on top of the heavier malt.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#C9772F", ink: "#9A5320", illo: "#BFAE48", illo2: "#3F7A52" },
    illustration: "pear",
  },
  {
    slug: "freezing-winter-mint",
    name: "Freezing Winter Mint",
    canName: ["Winter", "Mint"],
    style: "Pale Ale with Mint and Green Apple",
    canStyle: "Mint Pale Ale",
    abv: 5.2,
    category: "seasonal",
    season: "winter",
    availability: "December to February",
    tagline: "Cool mint, tart green apple and a crisp, clean finish.",
    description: [
      "Our holiday beer. We steep fresh mint after the boil, the way you'd make tea, and add pressed green apple during fermentation for a little tartness.",
      "The mint is cool, not toothpaste. It's light enough for a holiday party that starts at noon.",
    ],
    farm: {
      name: "Oak Hollow Herb Farm",
      crop: "Mint",
      location: "Lexington County, South Carolina",
    },
    pairings: ["Classic hush puppies", "Mustard-glazed salmon", "Key lime cheesecake"],
    styleNote: {
      title: "About herbs in beer",
      body: "Before hops became standard, brewers flavored beer with herbs of all kinds. Mint is delicate, so we add it once the wort has cooled a little, which keeps the fresh smell and avoids a cooked, bitter taste.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#5E9E8A", ink: "#3D6E60", illo: "#5E9E8A", illo2: "#9BBF5A" },
    illustration: "mint",
  },
  {
    slug: "berry-bloom",
    name: "Berry Bloom",
    canName: ["Berry", "Bloom"],
    style: "Wheat Ale with Spring Berries",
    canStyle: "Mixed Berry Wheat",
    abv: 4.8,
    category: "seasonal",
    season: "spring",
    availability: "March to May",
    tagline: "Strawberry, blackberry and blueberry over a soft wheat body.",
    description: [
      "Spring is berry season in South Carolina, starting with strawberries in late March. Berry Bloom uses whatever our farm has the most of that week, so each batch leans a little differently.",
      "It's pink-purple, fruity on the nose and dry at the end. It's our beer for the Same Table St. Patrick's celebration and the first warm weekends in the garden.",
    ],
    farm: {
      name: "Red Clay Berry Farm",
      crop: "Strawberries, blackberries and blueberries",
      location: "Conway, South Carolina",
    },
    pairings: ["Pigs in a blanket", "Southern shrimp and grits", "Key lime cheesecake"],
    styleNote: {
      title: "About fruited wheat ales",
      body: "American wheat ales use plenty of wheat malt for a light, slightly bready body and a clean yeast that stays out of the way. That leaves room for fruit. We add the berries after the main fermentation so the yeast doesn't carry off their aroma.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#B0435E", ink: "#8E3049", illo: "#B0435E", illo2: "#3F7A52" },
    illustration: "berries",
  },
  {
    slug: "watermelon-blueberry",
    name: "Watermelon Blueberry",
    canName: ["Watermelon", "Blueberry"],
    style: "Wheat Ale with Watermelon and Blueberries",
    canStyle: "Watermelon Wheat",
    abv: 4.6,
    category: "seasonal",
    season: "summer",
    availability: "June to August",
    tagline: "Juicy watermelon, a little blueberry and a dry finish.",
    description: [
      "Made with Charleston Gray, a long, sweet watermelon first bred in Charleston in the 1950s. We press the melons and add the juice after fermentation, with a smaller amount of blueberries for color and a bit of tartness.",
      "It tastes like sitting on the porch at sunset in July, which is the whole idea.",
    ],
    farm: {
      name: "Cypress Row Melons",
      crop: "Charleston Gray watermelons",
      location: "Hampton County, South Carolina",
    },
    pairings: ["Carolina crab cakes", "Mustard-glazed salmon", "Berry spritzer for the kids"],
    styleNote: {
      title: "About fruit in summer beers",
      body: "Watermelon is mostly water, so its flavor is easy to lose. Adding the juice once fermentation is finished, and keeping the beer light, lets the melon come through instead of being covered by malt.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#4A5FA0", ink: "#3B4C85", illo: "#E8909A", illo2: "#3F7A52" },
    illustration: "watermelon",
  },
  {
    slug: "georgia-sunshine",
    name: "Georgia Sunshine",
    canName: ["Georgia", "Sunshine"],
    style: "Blonde Ale with Peaches and Oranges",
    canStyle: "Peach Orange Blonde",
    abv: 5.0,
    category: "seasonal",
    season: "summer",
    availability: "June to August",
    tagline: "Yellow peach and orange, sweet up front and crisp at the end.",
    description: [
      "Southern yellow peaches and Florida oranges go into a light blonde ale. The peach gives it body and the orange keeps it bright.",
      "This is the one to order when it's 95 degrees out and you want something cold that still tastes like fruit.",
    ],
    farm: {
      name: "Saluda Ridge Peaches",
      crop: "Yellow peaches",
      location: "Saluda County, South Carolina",
    },
    pairings: ["Southern shrimp and grits", "Pulled pork sandwich with spiced apple glaze", "Lemonade for the kids"],
    styleNote: {
      title: "About blonde ales",
      body: "Blonde ales are pale, light and lightly hopped, one of the easiest styles to drink. That simple base is good for fruit, because there's little malt or bitterness to compete with it.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#E39B3A", ink: "#A9601C", illo: "#E8A04A", illo2: "#3F7A52" },
    illustration: "peach",
  },
  {
    slug: "fig-jam-nectar",
    name: "Fig Jam Nectar",
    canName: ["Fig Jam", "Nectar"],
    style: "Brown Ale with Figs and Sorghum",
    canStyle: "Fig Brown Ale",
    abv: 6.2,
    category: "seasonal",
    season: "fall",
    availability: "September to November",
    tagline: "Ripe fig, sweet sorghum and toasted malt. Cozy and earthy.",
    description: [
      "Figs grow in backyards all over the Lowcountry and ripen at the end of summer. We cook them down with sweet sorghum molasses, our secret ingredient, and add them to a brown ale.",
      "It's rich without being sweet. Good for walking through falling leaves and corn mazes in October.",
    ],
    farm: {
      name: "Wild Fig Farm",
      crop: "Figs",
      location: "Berkeley County, South Carolina",
    },
    pairings: ["Pulled pork sandwich with spiced apple glaze", "Nutmeg pecan sandies", "Persimmon cobbler"],
    styleNote: {
      title: "About brown ales",
      body: "Brown ales get their color and nutty, toasty taste from darker roasted malts. They're smooth and not very bitter, so dried and cooked fruits like fig fit them well.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#6B3A5A", ink: "#6B3A5A", illo: "#7A4466", illo2: "#3F7A52" },
    illustration: "fig",
  },
  {
    slug: "misty-muscadine",
    name: "Misty Muscadine",
    canName: ["Misty", "Muscadine"],
    style: "Sour Ale with Muscadine Grapes",
    canStyle: "Muscadine Sour",
    abv: 5.5,
    category: "seasonal",
    season: "fall",
    availability: "September to November",
    tagline: "Thick-skinned Southern grapes, a little tart and very rich.",
    description: [
      "Muscadines are a grape native to the Southeast. They have thick skins that hold up to the humidity, and a deep, musky flavor you won't find in grocery store grapes.",
      "We crush them, skins and all, into a lightly sour ale. The skins give it a dense, rich edge and a purple color.",
    ],
    farm: {
      name: "Pee Dee Vineyard",
      crop: "Muscadine grapes",
      location: "Marion County, South Carolina",
    },
    pairings: ["Carolina crab cakes", "Southern shrimp and grits", "Key lime cheesecake"],
    styleNote: {
      title: "About sour ales",
      body: "Sour ales get their tartness from lactic acid bacteria, the same kind used to make yogurt. Ours is only lightly sour, enough to make the grape flavor stand out.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#4B3B6B", ink: "#4B3B6B", illo: "#5B4A85", illo2: "#3F7A52" },
    illustration: "grapes",
  },
];

export function getBeer(slug: string): Beer | undefined {
  return BEERS.find((b) => b.slug === slug);
}

export const CORE_BEERS = BEERS.filter((b) => b.category === "core");
export const SEASONAL_BEERS = BEERS.filter((b) => b.category === "seasonal");

/** Every seasonal beer that is out right now (most seasons have two). */
export const CURRENT_SEASONALS = SEASONAL_BEERS.filter((b) => b.season === CURRENT_SEASON);

/** The featured seasonal: the first one listed for this season. */
export const CURRENT_SEASONAL = CURRENT_SEASONALS[0];

/** The seasonals for a given season. */
export function seasonalsFor(season: Season): Beer[] {
  return SEASONAL_BEERS.filter((b) => b.season === season);
}

/** Beers you can buy right now: the year-round beers plus this season's. */
export const AVAILABLE_BEERS = [...CURRENT_SEASONALS, ...CORE_BEERS];

export function isAvailable(beer: Beer): boolean {
  return beer.category === "core" || beer.season === CURRENT_SEASON;
}

/** "4.8%" style label. Non-alcoholic beers show the real figure too. */
export function abvLabel(beer: Beer): string {
  return `${beer.abv.toFixed(1)}% ABV`;
}
