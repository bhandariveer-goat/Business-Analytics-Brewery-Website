import type { Metadata } from "next";
import Link from "next/link";
import { SixPack } from "@/components/can/SixPack";
import { KegOrder } from "@/components/shop/KegOrder";
import { SixPackProduct } from "@/components/shop/SixPackProduct";
import { LegalNote } from "@/components/site/LegalNote";
import { ButtonLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/layout";
import { ShippingBox } from "@/components/can/ShippingBox";
import { BoxIcon, StoreIcon, TruckIcon } from "@/components/ui/icons";
import { AVAILABLE_BEERS, getBeer } from "@/data/beers";
import { CLUB_PACK_PRICE, PRICES, SHIPPING_RATES } from "@/data/pricing";
import { LOCAL_DELIVERY_RADIUS_MILES } from "@/data/shipping";
import { SITE } from "@/data/site";
import { money } from "@/lib/format";

export const metadata: Metadata = {
  title: "Shop",
  description: "Six-packs, mix-and-match six-packs and kegs. Ship, local delivery or pickup in Myrtle Beach.",
};

export default function ShopPage() {
  const mixPreview = ["pear-persimmon", "low-tide", "freezing-winter-mint", "sea-oats", "front-porch", "pear-persimmon"].map((s) => getBeer(s)!);

  return (
    <>
      <section className="pb-10 pt-12 lg:pt-16">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Shop"
            title="Take some home"
            lead="Six-packs ship to your door, or pick them up at the garden. Kegs are for pickup or local delivery around Myrtle Beach."
          />
          <nav aria-label="Shop sections" className="mt-8 flex flex-wrap gap-2">
            {[
              ["#six-packs", "Six-packs"],
              ["#mix-six", "Mix Six"],
              ["#kegs", "Kegs and barrels"],
              ["#delivery", "Delivery"],
              ["#packaging", "Packaging"],
            ].map(([href, label]) => (
              <a key={href} href={href} className="inline-flex min-h-10 items-center rounded-full border border-driftwood bg-shell px-4 text-sm font-semibold hover:border-navy">
                {label}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <section id="six-packs" aria-labelledby="six-title" className="scroll-mt-28 pb-16">
        <Container>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h2 id="six-title" className="text-[1.75rem] sm:text-[2.25rem]">
              Six-packs
            </h2>
            <p className="text-harbor">
              {money(PRICES.sixPack)} each · Members pay {money(CLUB_PACK_PRICE)}
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AVAILABLE_BEERS.map((b) => (
              <SixPackProduct key={b.slug} beer={b} />
            ))}
            <article id="mix-six" className="flex scroll-mt-28 flex-col justify-between rounded-[var(--radius-card)] bg-navy p-5 text-shell on-navy sm:p-6">
              <div className="rounded-xl bg-[#1b3459] px-[8%] pb-[5%] pt-[7%]">
                <SixPack beers={mixPreview} className="w-full" />
              </div>
              <div className="mt-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[1.35rem]">Mix Six</h3>
                  <p className="font-semibold">{money(PRICES.mixSix)}</p>
                </div>
                <p className="mt-2 text-[#d7dee8]">Pick any six cans from the {AVAILABLE_BEERS.length} beers in stock. Good for a cooler or a gift.</p>
                <ButtonLink href="/shop/mix-six" variant="light" className="mt-5 w-full">
                  Build your Mix Six
                </ButtonLink>
              </div>
            </article>
          </div>
        </Container>
      </section>

      <section id="kegs" aria-labelledby="kegs-title" className="scroll-mt-28 border-t border-driftwood bg-dune py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              id="kegs-title"
              eyebrow="For parties and events"
              title="Kegs and barrels"
              lead="Reunions, weddings, the beach house for the week. Pick up at the brewery, or we'll deliver within about 25 miles."
            />
            <ul className="mt-6 space-y-2 text-harbor">
              <li>A 1/6 barrel pours about 41 pints, enough for a backyard party of 15 to 20.</li>
              <li>Every keg has a refundable deposit, returned when the keg comes back.</li>
              <li>We lend a hand pump with any keg. Order two days ahead so we can have it cold.</li>
            </ul>
            <p className="mt-6 text-sm text-slate">
              Buying for a bar or restaurant?{" "}
              <Link href="/wholesale" className="font-semibold text-navy underline underline-offset-2">
                See trade pricing
              </Link>
            </p>
          </div>
          <KegOrder />
        </Container>
      </section>

      <section id="delivery" aria-labelledby="delivery-title" className="scroll-mt-28 py-16 lg:py-20">
        <Container>
          <h2 id="delivery-title" className="text-[1.75rem] sm:text-[2.25rem]">
            Three ways to get it
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: <BoxIcon className="size-6" />,
                title: "Ship to my home",
                price: `${money(SHIPPING_RATES.flatRatePerSixPack)} per six-pack`,
                body: "Six-packs only. 3 to 5 business days to states we can ship to. An adult 21 or older has to sign for the box.",
              },
              {
                icon: <TruckIcon className="size-6" />,
                title: "Local delivery",
                price: `${money(SHIPPING_RATES.localDeliveryFee)}, or ${money(SHIPPING_RATES.localKegDeliveryFee)} with kegs`,
                body: `Within about ${LOCAL_DELIVERY_RADIUS_MILES} miles of the brewery, from Pawleys Island to Little River. Our driver checks ID at the door.`,
              },
              {
                icon: <StoreIcon className="size-6" />,
                title: "Pickup at the brewery",
                price: "Free",
                body: `${SITE.pickupHours}. Ready the next day. Bring the ID that matches the name on the order.`,
              },
            ].map((d) => (
              <div key={d.title} className="rounded-[var(--radius-card)] border border-driftwood bg-shell p-6">
                {d.icon}
                <h3 className="mt-4 text-[1.3rem]">{d.title}</h3>
                <p className="mt-1 font-semibold">{d.price}</p>
                <p className="mt-2 text-harbor">{d.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-harbor">Six-Pack Club members ship free on two or more six-packs per box.</p>
          <LegalNote className="mt-8" />
        </Container>
      </section>

      <section id="packaging" aria-labelledby="pack-title" className="scroll-mt-28 border-t border-driftwood py-16 lg:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal className="rounded-[22px] bg-dune p-6 sm:p-10">
            <ShippingBox beers={AVAILABLE_BEERS} className="w-full" />
          </div>
          <div>
            <SectionHeading id="pack-title" eyebrow="Packaging" title="How your beer travels" />
            <div className="prose-body mt-6 text-[1.05rem] text-harbor">
              <p>
                Shipped cans go out in our own box: plain recyclable cardboard with the crest on the lid. Inside, each can sits in a molded pulp insert made from recycled paper. There&apos;s no foam and no plastic, so the whole box can go in your curbside recycling.
              </p>
              <p>
                We only ship cans, never glass. An empty 12 oz can weighs about half an ounce; an empty glass bottle weighs around seven. A boxed six-pack of cans comes in about two pounds lighter than the same beer in bottles, which means less fuel to move it and nothing to break on the way.
              </p>
              <p>Cans also keep out all light, so the hops in Sea Oats taste the same in Ohio as they do at the taproom.</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
