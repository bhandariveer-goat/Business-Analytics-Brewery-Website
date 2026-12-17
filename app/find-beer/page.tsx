import type { Metadata } from "next";
import { FindBeerList } from "@/components/site/FindBeerList";
import { ButtonLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/layout";
import { StrandMap, placeFor } from "@/components/site/StrandMap";
import { ACCOUNTS } from "@/data/accounts";

export const metadata: Metadata = {
  title: "Find Our Beer",
  description: "Bars, restaurants, golf clubs and shops around Myrtle Beach and across South Carolina that pour or sell our beer.",
};

export default function FindBeerPage() {
  return (
    <section className="pb-20 pt-12 lg:pt-16">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Find Beer"
          title="Where to find us in South Carolina"
          lead="On tap and in cans from Pawleys Island to Little River, plus bars in Greenville, Columbia, Charleston, Hilton Head and Florence. Ask for us by name."
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="overflow-hidden rounded-[var(--radius-card)] border border-driftwood">
              <StrandMap
                className="block h-auto w-full"
                title="Map of the Grand Strand showing the brewery and the places that pour our beer"
                pins={ACCOUNTS.map((a) => placeFor(a.area)).filter((p): p is NonNullable<typeof p> => p !== null)}
              />
            </div>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate">
              <span className="inline-block size-3 rounded-full bg-citrus" aria-hidden="true" /> Places on the Grand Strand that pour or sell our beer. Bars elsewhere in the state are in the list.
            </p>
            <div className="mt-5 rounded-[var(--radius-card)] border border-driftwood bg-shell p-5">
              <p className="font-semibold">Pour our beer at your place</p>
              <p className="mt-1 text-sm text-harbor">Trade Program members get listed here for free.</p>
              <ButtonLink href="/wholesale#apply" size="sm" className="mt-4">
                Apply for the Trade Program
              </ButtonLink>
            </div>
          </div>
          <FindBeerList />
        </div>
      </Container>
    </section>
  );
}
