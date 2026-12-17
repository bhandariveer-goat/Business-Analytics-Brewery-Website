import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Photo, SectionHeading } from "@/components/ui/layout";
import { Can } from "@/components/can/Can";
import { StrandMap } from "@/components/site/StrandMap";
import { AVAILABLE_BEERS } from "@/data/beers";
import { AccessIcon, ClockIcon, KidIcon, PinIcon } from "@/components/ui/icons";
import { MENU } from "@/data/menu";
import { SITE, fullAddress } from "@/data/site";
import { moneyShort } from "@/lib/format";

export const metadata: Metadata = {
  title: "Visit the Beer Garden",
  description: "Family hours, a fenced play area, accessible seating, a farm-to-table kitchen and our hours in Myrtle Beach.",
};

export default function VisitPage() {
  return (
    <>
      <section className="pb-14 pt-12 lg:pt-16">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-end lg:gap-16">
          <SectionHeading
            as="h1"
            eyebrow="Visit"
            title="The beer garden"
            lead="Shade sails over picnic tables, a lawn for cornhole, a fenced play area where you can see it from your table, and a kitchen cooking from the same farms that grow our fruit."
          />
          <div className="rounded-[var(--radius-card)] border border-driftwood bg-shell p-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="flex gap-3">
                <ClockIcon className="mt-0.5 size-5 shrink-0" />
                <div>
                  <h2 className="font-sans text-base font-semibold">Hours</h2>
                  <ul className="mt-1 space-y-1 text-[0.95rem] text-harbor">
                    {SITE.hours.map((h) => (
                      <li key={h.days}>
                        {h.days}: {h.open} to {h.close}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-sm text-slate">Kitchen closes {SITE.kitchenCloses.toLowerCase()}.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <PinIcon className="mt-0.5 size-5 shrink-0" />
                <div>
                  <h2 className="font-sans text-base font-semibold">Find us</h2>
                  <p className="mt-1 text-[0.95rem] text-harbor">{fullAddress()}</p>
                  <p className="mt-1 text-[0.95rem] text-harbor">{SITE.phone}</p>
                  <p className="mt-2 text-sm text-slate">Free parking lot, bike racks, golf-cart lane.</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Photos of the garden" className="pb-16 lg:pb-24">
        <Container className="grid gap-4 sm:grid-cols-3">
          <Photo
            src="/images/hero-beach.jpg"
            alt="The beach near the brewery at sunset, with sea oats on the dunes"
            className="aspect-[4/3] sm:col-span-2 sm:aspect-auto sm:min-h-[420px]"
            position="30% 60%"
            caption="Close enough to the beach that sandy feet are normal here."
            sizes="(min-width: 640px) 66vw, 100vw"
          />
          <div className="grid gap-4">
            <Photo src="/images/brewer-zest.jpg" alt="A brewer adding citrus zest to the kettle" className="aspect-[4/3]" position="66% 50%" caption="Brewed at our South Carolina brewing sites." sizes="(min-width: 640px) 33vw, 100vw" />
            <div className="flex aspect-[4/3] items-end justify-center overflow-hidden rounded-[var(--radius-card)] bg-navy px-6 pt-6">
              {AVAILABLE_BEERS.map((b, i) => (
                <Can key={b.slug} beer={b} labelled={false} cold={i === 0} className={`h-[88%] w-auto ${i > 0 ? "-ml-[9%]" : ""}`} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="family-title" className="border-t border-driftwood bg-dune py-16 lg:py-24">
        <Container>
          <SectionHeading id="family-title" eyebrow="Everyone's welcome" title="Families, wheelchairs, strollers and dogs" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-[var(--radius-card)] bg-shell p-6">
              <KidIcon className="size-7" />
              <h3 className="mt-4 text-[1.35rem]">Kids and family hours</h3>
              <p className="mt-2 text-harbor">
                Kids are welcome with an adult every day until {SITE.familyHoursEnd}, and the play area is fenced and shaded, with one gate that faces the tables. We keep high chairs, a kids&apos; menu, crayons, and changing tables in both restrooms.
              </p>
            </article>
            <article className="rounded-[var(--radius-card)] bg-shell p-6">
              <AccessIcon className="size-7" />
              <h3 className="mt-4 text-[1.35rem]">Accessible seating</h3>
              <p className="mt-2 text-harbor">
                Step-free entry from the parking lot, firm paths across the garden, and accessible tables in the shade near the bar and the restrooms. Our menus come in large print, and the counter has a lowered section for ordering.
              </p>
            </article>
            <article className="rounded-[var(--radius-card)] bg-shell p-6">
              <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 11c-1.4 0-2-1.2-2-2.5S3.8 6 5 6s2 1.2 2 2.5S6.4 11 5 11ZM19 11c-1.4 0-2-1.2-2-2.5S17.8 6 19 6s2 1.2 2 2.5-.6 2.5-2 2.5ZM9.5 7C8.2 7 7.5 5.8 7.5 4.5S8.2 2 9.5 2s2 1.2 2 2.5S10.8 7 9.5 7ZM14.5 7c-1.3 0-2-1.2-2-2.5s.7-2.5 2-2.5 2 1.2 2 2.5-.7 2.5-2 2.5ZM12 11c-3 0-6 4.5-6 7 0 1.7 1.3 2.5 3 2.5 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.7 0 3-.8 3-2.5 0-2.5-3-7-6-7Z" />
              </svg>
              <h3 className="mt-4 text-[1.35rem]">Dogs and the lawn</h3>
              <p className="mt-2 text-harbor">
                Dogs on leashes are welcome in the garden (not inside the taproom). Water bowls are by the gate. Lawn games are free to borrow from the bar: cornhole, giant Jenga and a bocce set.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section id="menu" aria-labelledby="menu-title" className="scroll-mt-24 py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading id="menu-title" eyebrow="Kitchen" title="From the same farms" lead="A short menu that changes with what our partners are picking. Here's a preview." />
            <Photo src="/images/farm-satsumas.jpg" alt="Satsumas picked into a wooden crate" className="mt-8 aspect-[4/3]" position="40% 50%" caption="This month's fruit goes into the beer and onto the menu." />
          </div>
          <div className="space-y-10">
            {MENU.map((section) => (
              <div key={section.section}>
                <h3 className="border-b-2 border-navy pb-2 text-[1.5rem]">{section.section}</h3>
                {section.note && <p className="mt-2 text-sm text-slate">{section.note}</p>}
                <ul className="divide-y divide-driftwood">
                  {section.items.map((item) => (
                    <li key={item.name} className="py-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="font-semibold">{item.name}</p>
                        <p className="shrink-0 font-semibold tabular-nums">{moneyShort(item.price)}</p>
                      </div>
                      <p className="mt-0.5 text-harbor">{item.description}</p>
                      {(item.source || item.pairsWith) && (
                        <p className="mt-1 text-sm text-slate">
                          {item.source}
                          {item.source && item.pairsWith && " · "}
                          {item.pairsWith && `Try it with ${item.pairsWith}`}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-sm text-slate">Menu and prices are a preview and change with the season.</p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="map-title" className="border-t border-driftwood bg-dune py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-driftwood">
            <StrandMap className="block h-auto w-full" title="Map of the Grand Strand with the brewery and garden in Myrtle Beach" />
          </div>
          <div>
            <h2 id="map-title" className="text-[1.75rem] sm:text-[2.25rem]">
              Getting here
            </h2>
            <p className="mt-3 text-harbor">{fullAddress()}</p>
            <ul className="mt-5 space-y-2 text-harbor">
              <li>Free lot with accessible spaces next to the garden gate</li>
              <li>Bike racks and a lane for golf carts</li>
              <li>Rideshare pickup by the front entrance</li>
            </ul>
            <ButtonLink href="/find-beer" variant="secondary" className="mt-7">
              Find our beer around town
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
