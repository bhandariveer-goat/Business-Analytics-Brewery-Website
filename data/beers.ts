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
  winter: { label: "Winter", months: "December to February", fruit: "Citrus" },
  spring: { label: "Spring", months: "March to May", fruit: "Strawberry" },
  summer: { label: "Summer", months: "June to August", fruit: "Watermelon" },
  fall: { label: "Fall", months: "September to November", fruit: "Apple" },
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
    slug: "satsuma-wit",
    name: "Hollins Point Satsuma Wit",
    canName: ["Satsuma", "Wit"],
    style: "Belgian-Style Witbier with Satsumas",
    canStyle: "Citrus Witbier",
    abv: 5.0,
    category: "seasonal",
    season: "winter",
    availability: "December to February",
    tagline: "Lowcountry satsumas, coriander and a soft wheat body.",
    description: [
      "Satsumas are a cold-hardy mandarin that grows along the South Carolina coast. They ripen in late fall and early winter, when almost nothing else in the state is fruiting, which makes them our winter beer.",
      "We zest and juice them, add them at the end of the boil with coriander, and ferment with a Belgian wit yeast. It pours pale and hazy and smells like peeling an orange.",
    ],
    farm: {
      name: "Hollins Point Citrus",
      crop: "Satsuma mandarins",
      location: "Charleston County, South Carolina",
    },
    pairings: ["Oysters from the roast", "Citrus shrimp salad", "Goat cheese and honey flatbread"],
    styleNote: {
      title: "About witbier",
      body: "Witbier, or white beer, is an old Belgian style brewed with unmalted wheat, orange peel and coriander. The wheat and yeast keep it pale and cloudy. It's lighter than it looks.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#D9782D", ink: "#A9541C", illo: "#D9782D", illo2: "#3F7A52" },
    illustration: "satsuma",
  },
  {
    slug: "strawberry-wheat",
    name: "Red Clay Strawberry Wheat",
    canName: ["Strawberry", "Wheat"],
    style: "American Wheat Ale with Strawberries",
    canStyle: "Fruited Wheat",
    abv: 4.8,
    category: "seasonal",
    season: "spring",
    availability: "March to May",
    tagline: "Ripe strawberry, a light wheat body and a dry finish.",
    description: [
      "South Carolina strawberries come in from late March into May, and we time the batch to the first big pick. Every barrel gets a little over two pounds of whole berries.",
      "It's pink, it smells like a pick-your-own field, and it finishes dry, so it never tastes like candy.",
    ],
    farm: {
      name: "Red Clay Berry Farm",
      crop: "Strawberries",
      location: "Conway, South Carolina",
    },
    pairings: ["Spinach salad with pecans", "Chicken salad sandwich", "Strawberry shortcake"],
    styleNote: {
      title: "About fruited wheat ales",
      body: "American wheat ales use plenty of wheat malt for a light, slightly bready body and a clean yeast that stays out of the way. That leaves room for fruit. We add the berries after the main fermentation so the yeast doesn't carry off their aroma.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#C4424E", ink: "#A3313D", illo: "#C4424E", illo2: "#3F7A52" },
    illustration: "strawberry",
  },
  {
    slug: "watermelon-gose",
    name: "Cypress Row Watermelon Gose",
    canName: ["Watermelon", "Gose"],
    style: "Gose with Watermelon and Sea Salt",
    canStyle: "Watermelon Gose",
    abv: 4.4,
    category: "seasonal",
    season: "summer",
    availability: "June to August",
    tagline: "Fresh watermelon, a pinch of sea salt and a tart finish.",
    description: [
      "This one is for a 95-degree afternoon. We press melons from our partner farm and add the juice to a gose, a German style brewed with salt and coriander and soured a little.",
      "The salt makes the melon taste sweeter, the same trick as salting a slice at a cookout.",
    ],
    farm: {
      name: "Cypress Row Melons",
      crop: "Watermelons",
      location: "Hampton County, South Carolina",
    },
    pairings: ["Grilled fish tacos", "Watermelon and feta salad", "Fried green tomatoes"],
    styleNote: {
      title: "About gose",
      body: "Gose (say GO-zuh) comes from Goslar and Leipzig in Germany. It's a wheat beer with salt and coriander, soured with lactic bacteria, low in alcohol and very refreshing. Ours is only lightly tart.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#3F7A52", ink: "#3F7A52", illo: "#E8909A", illo2: "#3F7A52" },
    illustration: "watermelon",
  },
  {
    slug: "apple-saison",
    name: "Ridgeview Apple Saison",
    canName: ["Apple", "Saison"],
    style: "Farmhouse Saison with Upstate Apples",
    canStyle: "Apple Saison",
    abv: 5.8,
    category: "seasonal",
    season: "fall",
    availability: "September to November",
    tagline: "Pressed Upstate apples, peppery yeast and a crisp, dry finish.",
    description: [
      "South Carolina's apples grow in the Upstate, near the Blue Ridge, and the harvest runs from late summer through October. We press fresh apples and ferment the juice with a farmhouse saison yeast that adds a little pepper and clove.",
      "It's dry and bright, closer to a good cider than a pumpkin beer.",
    ],
    farm: {
      name: "Ridgeview Orchard",
      crop: "Apples",
      location: "Oconee County, South Carolina",
    },
    pairings: ["Pork chop with apple butter", "Sharp cheddar board", "Sweet potato fries"],
    styleNote: {
      title: "About saisons",
      body: "Saisons began as farmhouse beers in Wallonia, the French-speaking part of Belgium, brewed in the cool months for farmworkers to drink at harvest. The yeast does most of the work: it ferments very dry and gives spicy, fruity flavors.",
    },
    kegs: ["sixth", "half"],
    colors: { band: "#C49A2F", ink: "#8A6A14", illo: "#C4424E", illo2: "#3F7A52" },
    illustration: "apple",
  },
];

export function getBeer(slug: string): Beer | undefined {
  return BEERS.find((b) => b.slug === slug);
}

export const CORE_BEERS = BEERS.filter((b) => b.category === "core");
export const SEASONAL_BEERS = BEERS.filter((b) => b.category === "seasonal");

/** The seasonal beer that is out right now. */
export const CURRENT_SEASONAL = SEASONAL_BEERS.find(
  (b) => b.season === CURRENT_SEASON,
)!;

/** Beers you can buy right now: the year-round beers plus this season's. */
export const AVAILABLE_BEERS = [CURRENT_SEASONAL, ...CORE_BEERS];

export function isAvailable(beer: Beer): boolean {
  return beer.category === "core" || beer.season === CURRENT_SEASON;
}

/** "4.8%" style label. Non-alcoholic beers show the real figure too. */
export function abvLabel(beer: Beer): string {
  return `${beer.abv.toFixed(1)}% ABV`;
}
