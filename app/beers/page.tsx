import type { Metadata } from "next";
import { BeerGrid } from "@/components/beer/BeerGrid";
import { Can } from "@/components/can/Can";
import { Container, SectionHeading } from "@/components/ui/layout";
import { BEERS, CURRENT_SEASON, CURRENT_SEASONAL, SEASON_ORDER, getBeer } from "@/data/beers";

export const metadata: Metadata = {
  title: "Our Beers",
  description: "Four year-round beers and four seasonal beers, each brewed with fruit from a South Carolina farm.",
};

// Year-round first, then seasonals starting with the one that's out now.
const ordered = [
  CURRENT_SEASONAL,
  ...BEERS.filter((b) => b.category === "core"),
  ...SEASON_ORDER.map((_, i) => SEASON_ORDER[(SEASON_ORDER.indexOf(CURRENT_SEASON) + 1 + i) % 4])
    .slice(0, 3)
    .map((s) => BEERS.find((b) => b.season === s)!),
];

const parts = [
  { n: 1, title: "The crest", body: "Our palmetto and waves. Same on every can, so you can spot us in a cooler." },
  { n: 2, title: "The name", body: "Year-round beers get a name from the coast. Seasonals are named for the fruit, and the farm's name goes in front." },
  { n: 3, title: "Style and strength", body: "What kind of beer it is and how strong, in plain numbers." },
  { n: 4, title: "The color band", body: "One color and one drawing per beer. Seasonals use the color of their fruit." },
  { n: 5, title: "Grown at", body: "The farm that grew the fruit or grain. If we can't name the farm, we don't brew the beer." },
];

export default function BeersPage() {
  return (
    <>
      <section className="pb-12 pt-12 lg:pt-16">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Our Beers"
            title="Four beers all year, and one for each season"
            lead="The year-round beers are the ones we'd want after a round of golf or a day at the beach. The seasonals follow the South Carolina harvest, one farm and one fruit at a time."
          />
        </Container>
      </section>
      <section className="pb-20">
        <Container>
          <BeerGrid beers={ordered} />
        </Container>
      </section>

      <section aria-labelledby="read-title" className="border-t border-driftwood bg-dune py-16 lg:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="mx-auto w-full max-w-[300px] lg:max-w-[340px]">
            <Can beer={getBeer("strawberry-wheat")!} className="w-full" />
          </div>
          <div>
            <SectionHeading id="read-title" eyebrow="The label" title="How to read our cans" lead="Every can uses the same layout, top to bottom. Only the color, the drawing and the words change." />
            <ol className="mt-10 grid gap-6 sm:grid-cols-2">
              {parts.map((p) => (
                <li key={p.n} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-navy font-serif text-sm">{p.n}</span>
                  <div>
                    <h3 className="text-[1.2rem]">{p.title}</h3>
                    <p className="mt-1 text-harbor">{p.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>
    </>
  );
}
