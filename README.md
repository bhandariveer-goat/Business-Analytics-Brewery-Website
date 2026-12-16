# Myrtle Beach Brewing Co. website

A school business-plan project: the website for a family-friendly brewery and beer garden in Myrtle Beach, SC. The shop, checkout and memberships work end to end, but they are demos. No card is collected, nothing is charged or shipped, and everything you "buy" or "join" is saved in your own browser only.

![Home page](docs/home-desktop.jpg)

## Run it

You need Node.js 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000. The first visit shows the 21+ age gate; your answer is remembered in the browser.

The live site is at https://myrtlebeachbrewery.netlify.app. Netlify rebuilds it whenever `main` changes.

For a production build (what you'd present from):

```bash
npm run build
```

```bash
npm start
```

The first build downloads the two Google fonts (Young Serif and Figtree), so it needs an internet connection once.

## Where to change things

Everything editable lives in `/data`. Change a value there and every page that uses it updates.

| What | File | Notes |
| --- | --- | --- |
| Prices | `data/pricing.ts` | Six-pack, Mix Six, kegs, keg deposits, shipping and delivery fees, the club discount, trade volume tiers, sales tax estimate |
| Beers | `data/beers.ts` | Names, styles, ABV, tasting notes, farm partner, food pairings, can colors and drawing |
| Current season | `data/beers.ts`, `CURRENT_SEASON` | Set to `"winter"`, `"spring"`, `"summer"` or `"fall"`. The home page feature, shop stock and Mix Six follow it |
| Shippable states | `data/shipping.ts`, `SHIPPABLE_STATES` | Placeholder list. Must be checked against real state law before launch (see the note in the file) |
| Local delivery area | `data/shipping.ts`, `LOCAL_DELIVERY_ZIPS` | ZIP codes treated as within about 25 miles |
| Club and trade plans | `data/memberships.ts` | Tiers, frequencies, perks, FAQ, trade schedules, order cutoff |
| Address, phone, hours | `data/site.ts` | |
| Food menu | `data/menu.ts` | |
| Find Beer list | `data/accounts.ts` | |

The farm names on the cans (Hollins Point Citrus, Red Clay Berry Farm and the rest), the street address, the phone number and the bars on Find Beer are fictional stand-ins for the business plan. To use a real farm partner, change that beer's `farm.name` and `farm.location`, and for seasonal beers also `name` (for example `"Red Clay Strawberry Wheat"`). The can label picks it up automatically. Real candidate farms, with sources, are in [`docs/farm-partners.md`](docs/farm-partners.md).

To add a beer, copy an entry in `BEERS` and change it. Pick a `band` color and one of the existing drawings (`satsuma`, `strawberry`, `watermelon`, `apple`, `wave`, `seaOats`, `sunset`, `sun`). Drawings are in `components/can/illustrations.tsx`.

## What's on the site

| Page | Path |
| --- | --- |
| Home | `/` |
| Our Beers, with a filter and a page per beer | `/beers`, `/beers/[slug]` |
| Shop: six-packs, Mix Six, kegs, delivery options, packaging | `/shop` |
| Mix-and-match builder | `/shop/mix-six` |
| Cart, checkout, confirmation | `/cart`, `/checkout`, `/checkout/confirmation` |
| Memberships: both plans, savings table, comparison, FAQ | `/memberships` |
| Six-Pack Club sign-up | `/memberships/join` |
| For Bars & Restaurants, with the Trade application | `/wholesale` |
| My Membership dashboard | `/account` |
| Visit, About, Find Beer | `/visit`, `/about`, `/find-beer` |
| Style guide (colors, type, crest, every can) | `/styleguide` |

The design plan (palette, fonts, can label grid, site map) is in [`docs/design-proposal.md`](docs/design-proposal.md). All eight cans and the carriers:

![Can label system](docs/can-system.jpg)

## Things to try in a demo

1. Build a Mix Six, add a six-pack and a keg, and open checkout. "Ship to my home" is disabled while there's a keg in the cart.
2. Remove the keg and ship to New York: you'll get the "we can't ship there" message with a switch to pickup. Ship to Ohio instead, enter a date of birth, and place the order to see the tracking number and delivery estimate.
3. Join the Six-Pack Club with four six-packs, then skip a box, change your cans, switch your address and cancel from My Membership.
4. Apply for the Trade Program on the Wholesale page with a weekly order of 3 kegs (12 a month, so 10% off), then change kegs and the schedule from the dashboard. Your business shows up on Find Beer.
5. "Clear demo data" at the bottom of My Membership resets everything.

## Tech

Next.js 16 (App Router), TypeScript and Tailwind CSS 4. The crest, cans, carriers, shipping box and Grand Strand map are SVG components in `components/brand`, `components/can` and `components/site`. Cart, orders and memberships are kept in `localStorage` through a small store in `lib/store.ts`.

The home page hero (`components/home/FlavorShowcase.tsx`) cycles through all eight beers every 5.2 seconds. It pauses on hover, on keyboard focus and with its pause button, and it doesn't auto-play for visitors whose device asks for reduced motion. Sections fade up as they scroll into view (`components/site/Reveal.tsx`).

### Photos

The three photos in `public/images` (the beach, satsumas being picked, a brewer adding zest) are AI-generated. More couldn't be made in one day on the free image plan, so the garden, kids' area, beer flight, tacos, packaging and bartender shots aren't on the site yet. Those spots use product renders instead. To add a photo later, drop it in `public/images` and use the `Photo` component from `components/ui/layout.tsx`.

## Before a real launch

- Check `SHIPPABLE_STATES` against each state's current alcohol shipping law and the carrier's rules.
- Confirm the Myrtle Beach sales tax rate for beer (`SALES_TAX_RATE` is a placeholder).
- Replace the fictional farm names, address, phone and Find Beer accounts with real ones (with each farm's permission).
- Swap the AI-generated photos for real photos of the garden and team once they exist.
- Replace the demo checkout with a real payment provider and age verification service.
