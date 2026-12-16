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

To fill in a farm partner, replace `"[Farm Name]"` in that beer's `farm.name`, and for seasonal beers also in `name` (for example `"[Farm Name] Strawberry Wheat"` becomes `"Smith Farms Strawberry Wheat"`). The can label picks it up automatically.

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

Next.js 16 (App Router), TypeScript and Tailwind CSS 4. The crest, cans, carriers and illustrations are SVG components in `components/brand` and `components/can`; there are no image files. Cart, orders and memberships are kept in `localStorage` through a small store in `lib/store.ts`. Photo spots are labeled placeholder blocks that say which photo goes there.

## Before a real launch

- Check `SHIPPABLE_STATES` against each state's current alcohol shipping law and the carrier's rules.
- Confirm the Myrtle Beach sales tax rate for beer (`SALES_TAX_RATE` is a placeholder).
- Replace `[Farm Name]`, `[Street address]` and the other bracketed placeholders.
- Replace the demo checkout with a real payment provider and age verification service.
