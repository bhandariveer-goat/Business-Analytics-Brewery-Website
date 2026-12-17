import type { Metadata } from "next";
import Link from "next/link";
import { Can } from "@/components/can/Can";
import { Crest } from "@/components/brand/Crest";
import { Container, Photo, SectionHeading } from "@/components/ui/layout";
import { BEERS, SEASONS } from "@/data/beers";
import { BREWING_SITES, LOCATIONS, MISSION, TEAM } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Same Table Brewing Co.: our mission, our four taprooms, the team, and the South Carolina farms that grow our fruit and grain.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pb-16 pt-12 lg:pb-24 lg:pt-16">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading as="h1" eyebrow="Our story" title="Everyone gets a seat at the same table" />
            <div className="prose-body mt-8 max-w-[600px] text-[1.08rem] text-harbor">
              <p>{MISSION.company}</p>
              <p>{MISSION.myrtleBeach}</p>
              <p>
                Myrtle Beach is our fourth taproom. We had no regulars here, so we built the place we&apos;d want to bring our own families to: shade, picnic tables, a fenced play area you can see from your seat, quiet afternoons, and a kitchen cooking shrimp and grits, crab cakes and red rice. We call it affordable luxury, which mostly means paying attention to small things.
              </p>
            </div>
          </div>
          <div className="grid gap-4 self-start">
            <Photo src="/images/brewer-zest.jpg" alt="Our brewer pouring citrus zest into the kettle on a brew day" className="aspect-[4/5]" position="66% 50%" caption="Brew day: fresh fruit going into the kettle." priority />
            <Photo src="/images/farm-satsumas.jpg" alt="Satsumas being picked into a wooden crate" className="aspect-[16/10]" position="40% 50%" />
            <div className="flex items-center gap-5 rounded-[var(--radius-card)] bg-dune p-5">
              <Crest className="size-20 shrink-0" title="" background="#EFE7D6" />
              <p className="text-harbor">
                Our crest is a cabbage palmetto, the state tree, standing over the surf. <span className="font-semibold text-navy">Myrtle Beach, opened 2026.</span>
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="locations-title" className="border-t border-driftwood py-16 lg:py-24">
        <Container>
          <SectionHeading id="locations-title" eyebrow="Our taprooms" title="Four cities, one table" lead="Each taproom is built for the city it serves. Here's what each one taught us." />
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LOCATIONS.map((l) => (
              <li key={l.city} className="rounded-[var(--radius-card)] bg-shell p-5 ring-1 ring-driftwood">
                <p className="eyebrow text-slate">Opened {l.opened}</p>
                <h3 className="mt-1 text-[1.3rem]">{l.city}</h3>
                <p className="mt-3 text-sm text-harbor">{l.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="brewing-title" className="border-t border-driftwood bg-dune py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHeading id="brewing-title" eyebrow="How we brew" title="Brewed inland, poured on the coast" />
          <div className="prose-body max-w-[560px] text-[1.05rem] text-harbor">
            <p>
              We don&apos;t brew behind the bar. Our beer is made at three brewing sites in {BREWING_SITES.slice(0, -1).join(", ")} and {BREWING_SITES[BREWING_SITES.length - 1]}, where rent is low and there&apos;s room for tanks, then trucked to Myrtle Beach. That keeps the garden a garden instead of a factory floor.
            </p>
            <p>
              Every month we buy at least 200 pounds of malt from each of three South Carolina maltsters to support the state&apos;s grain growers. We plan which site brews what, and which malt goes where, to keep the cost of malt and trucking as low as we can.
            </p>
            <p>
              Extra barrels go to bars around the state, from Greenville to Hilton Head. It&apos;s a small part of our sales, but it&apos;s how people hear about us before they ever reach the beach.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="team-title" className="border-t border-driftwood py-16 lg:py-24">
        <Container>
          <SectionHeading id="team-title" eyebrow="Meet the team" title="The people at the table" />
          <ul className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3">
            {TEAM.map((t) => (
              <li key={t.name} className="rounded-[var(--radius-card)] bg-shell p-5 ring-1 ring-driftwood">
                <p className="font-serif text-[1.35rem] text-navy">{t.name}</p>
                <p className="mt-1 text-sm text-harbor">{t.role}</p>
              </li>
            ))}
          </ul>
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
