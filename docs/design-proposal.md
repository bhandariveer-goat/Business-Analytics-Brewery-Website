# Design proposal: Myrtle Beach Brewing Co.

This is the plan I worked from before building pages. The can renders in `docs/can-system.jpg` and the live style guide at `/styleguide` show the result.

## Palette

The base is warm sand and cream with deep navy for text. Each beer adds one color, and that color mostly lives on the can band and a few small details (a dot, a rule, a tag). Big areas stay sand, cream or navy.

| Role | Name | Hex | Notes |
| --- | --- | --- | --- |
| Page background | Sand | `#F7F2E8` | Most of the site |
| Alternate section | Dune | `#EFE7D6` | Every other band on long pages |
| Borders, placeholders | Driftwood | `#E2D6BE` | Hairlines and photo blocks |
| Cards | Shell | `#FCFAF5` | Slightly lighter than the page |
| Text and headers | Ocean navy | `#13294B` | 13:1 on Sand |
| Secondary text | Harbor | `#3D4F6B` | 7.4:1 on Sand |
| Captions | Slate | `#5B6880` | 5:1 on Sand, passes AA for body text |
| Winter accent | Citrus | `#D9782D` | Satsuma Wit |
| Spring accent | Strawberry | `#C4424E` | Strawberry Wheat |
| Summer accent | Watermelon | `#3F7A52` + `#E8909A` | Green rind, pink flesh |
| Fall accent | Apple gold | `#C49A2F` | Apple Saison |

Core beers get quieter band colors so the seasonal can is the one that stands out on the shelf: Low Tide ocean blue `#3C7593`, Sea Oats sage `#8A9A6A`, Front Porch rust `#9A4F2C`, Clear Day sky `#A8C9D4`.

Accent colors are never used for body text. Where an accent has to carry small text (a "Seasonal" tag, a price note), a darker ink version is used that passes 4.5:1, for example citrus ink `#A9541C` and apple ink `#8A6A14`.

No gradients in the UI. The only shading is on the cans themselves, to make them read as round metal.

## Type

Two families, both free on Google Fonts and self-hosted by Next.js at build time.

- Headlines and can names: **Young Serif**. It has the bracketed, slightly soft serifs of old brewery and seed-catalog lettering without looking costume-y. One weight, so headlines stay consistent.
- Body, labels, prices, forms: **Figtree**. Friendly, very readable at 15 to 17px on a phone, and it holds up in small tracked capitals for things like "4.8% ABV".

Scale (mobile / desktop): display 40/64, h1 34/52, h2 28/40, h3 21/26, body 16/17, small 14, eyebrow 12 in tracked caps.

## Logo

A round crest drawn in SVG: a palmetto tree over three wave lines, inside a double ring. The ring reads "Myrtle Beach Brewing Co." across the top and "Est. 2026 · Myrtle Beach, SC" across the bottom. There's a compact version (tree, waves, "Est. 2026") for small sizes like the top of a can, where ring text would be too small to read.

## Can label system

Every can uses the same grid. Only the band color, the illustration and the words change.

```
 ┌───────────────────────┐
 │        (crest)        │  compact crest, navy
 │                       │
 │      Strawberry       │  beer name, Young Serif, large, navy
 │        Wheat          │
 │  FRUITED WHEAT · 4.8% │  style + ABV, small tracked caps
 │                       │
 │███████████████████████│
 │███████ (berry) ███████│  color band with one simple illustration
 │███████████████████████│
 │                       │
 │       GROWN AT        │
 │      [Farm Name]      │  farm, small serif
 │   12 FL OZ · MB, SC   │
 └───────────────────────┘
```

The label stock is a matte cream on every can, so a row of six looks like a family. Cans render in SVG with soft cylinder shading, a brushed lid and a darker rim, and there is a six-pack carrier view in matte navy paperboard with the beer's band color along the bottom. Both views are used anywhere a product shows up.

## Beers

Year-round:

| Name | Style | ABV | Note | Illustration |
| --- | --- | --- | --- | --- |
| Low Tide | Rice Lager | 4.2% | Crisp and light, brewed with Carolina Gold rice. | Wave |
| Sea Oats | Hazy IPA | 6.5% | Mango, orange peel, a little pine. Soft, not sharp. | Sea oats |
| Front Porch | Honey Amber | 5.4% | Toasted bread and caramel, dry finish, local honey. | Setting sun |
| Clear Day | Non-Alcoholic Pale | 0.4% | Bright and hoppy, so the driver gets one too. | Sun |

Seasonal (each named after the partner farm, filled in later):

| Season | Name | ABV | Illustration |
| --- | --- | --- | --- |
| Winter | [Farm Name] Satsuma Wit | 5.0% | Satsuma |
| Spring | [Farm Name] Strawberry Wheat | 4.8% | Strawberry |
| Summer | [Farm Name] Watermelon Gose | 4.4% | Watermelon slice |
| Fall | [Farm Name] Apple Saison | 5.8% | Apple |

## Site map

```
/                         Home
/beers                    Our Beers (filter: All / Year-round / Seasonal)
/beers/[slug]             Beer detail (8 pages)
/shop                     Shop: six-packs, mix-and-match, kegs, packaging
/shop/mix-six             Mix-and-match builder
/cart                     Cart
/checkout                 Checkout (ship / local delivery / pickup)
/checkout/confirmation    Order confirmation with tracking number
/memberships              Six-Pack Club and Trade Program, comparison, FAQ
/memberships/join         Six-Pack Club sign-up (4 steps)
/wholesale                For Bars & Restaurants, with the Trade application
/account                  My Membership dashboard (club, trade, past orders)
/visit                    Beer garden, kids, accessibility, menu, map, hours
/find-beer                Where to drink and buy our beer
/about                    Our story and farm partners
/styleguide               Colors, type, cans (internal reference)
```

Primary nav: Beers, Shop, Memberships, Visit, Wholesale, About. "Find Beer" and the cart sit on the right.
