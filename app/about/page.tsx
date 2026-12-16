import type { Metadata } from "next";
import Link from "next/link";
import { Can } from "@/components/can/Can";
import { Crest } from "@/components/brand/Crest";
import { Container, Photo, SectionHeading } from "@/components/ui/layout";
import { BEERS, SEASONS } from "@/data/beers";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Why we built a family beer garden in Myrtle Beach, and the South Carolina farms that grow our fruit and grain.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pb-16 pt-12 lg:pb-24 lg:pt-16">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading as="h1" eyebrow="Our story" title="A brewery for the people who actually live and vacation here" />
            <div className="prose-body mt-8 max-w-[600px] text-[1.08rem] text-harbor">
              <p>
                Myrtle Beach gets millions of visitors a year, and most of them are families. Yet a lot of the places to get a good beer are dark rooms with a TV on every wall. We wanted somewhere you could bring your parents, your kids and your golf foursome, and where the beer would be worth the trip on its own.
              </p>
              <p>
                So the garden came first. Shade, picnic tables, a fenced play area you can see from your seat, and a kitchen that cooks real food. Then the beer: four we&apos;d happily drink every day, and one seasonal that changes with the South Carolina harvest.
              </p>
              <p>
                We call it affordable luxury, which mostly means paying attention to small things. Cold glasses. A clean restroom with a changing table. A six-pack that costs what a six-pack should and still looks good on the counter. A name on every can for the farm that grew what&apos;s inside it.
              </p>
            </div>
          </div>
          <div className="grid gap-4 self-start">
            <Photo src="/images/brewer-zest.jpg" alt="Our brewer pouring citrus zest into the kettle on a brew day" className="aspect-[4/5]" position="66% 50%" caption="Brew day: satsuma zest going into the kettle." priority />
            <Photo src="/images/farm-satsumas.jpg" alt="Satsumas being picked into a wooden crate" className="aspect-[16/10]" position="40% 50%" />
            <div className="flex items-center gap-5 rounded-[var(--radius-card)] bg-dune p-5">
              <Crest className="size-20 shrink-0" title="" background="#EFE7D6" />
              <p className="text-harbor">
                Our crest is a cabbage palmetto, the state tree, standing over the surf. <span className="font-semibold text-navy">Est. 2026.</span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id="farms" aria-labelledby="farms-title" className="scroll-mt-24 border-t border-driftwood bg-dune py-16 lg:py-24">
        <Container>
          <SectionHeading
            id="farms-title"
            eyebrow="Farm partners"
            title="Who grows what"
            lead="Every beer names the farm that grew its fruit or grain. Here is who grows what, and where."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BEERS.map((b) => (
              <li key={b.slug} className="relative flex flex-col rounded-[var(--radius-card)] bg-shell p-5">
                <div className="flex items-start gap-4">
                  <Can beer={b} labelled={false} className="w-14 shrink-0" />
                  <div>
                    <p className="eyebrow" style={{ color: b.category === "seasonal" ? b.colors.ink : undefined }}>
                      {b.season ? SEASONS[b.season].label : "Year-round"}
                    </p>
                    <h3 className="mt-1 text-[1.3rem]">{b.farm.name}</h3>
                    <p className="mt-1 font-semibold">{b.farm.crop}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-harbor">{b.farm.location}</p>
                <p className="mt-1 text-sm text-slate">
                  Goes into{" "}
                  <Link href={`/beers/${b.slug}`} className="font-semibold text-navy underline underline-offset-2">
                    {b.canName.join(" ")}
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="promise-title" className="py-16 lg:py-24">
        <Container narrow>
          <h2 id="promise-title" className="text-[1.75rem] sm:text-[2.4rem]">
            What we promise our farms
          </h2>
          <ul className="mt-8 divide-y divide-driftwood border-y border-driftwood text-[1.05rem]">
            <li className="py-5">
              <span className="font-semibold">We agree on a price before planting.</span> <span className="text-harbor">The farm knows what its crop is worth to us before the season starts, whatever the market does in June.</span>
            </li>
            <li className="py-5">
              <span className="font-semibold">We take the whole agreed amount.</span> <span className="text-harbor">Including fruit too ripe or too odd-looking for a grocery store, which brews just fine.</span>
            </li>
            <li className="py-5">
              <span className="font-semibold">Their name goes on the can.</span> <span className="text-harbor">And on the menu, and in the garden, so people can go buy from them directly.</span>
            </li>
          </ul>
        </Container>
      </section>
    </>
  );
}
