import type { Metadata } from "next";
import { FindBeerList } from "@/components/site/FindBeerList";
import { ButtonLink } from "@/components/ui/Button";
import { Container, PhotoPlaceholder, SectionHeading } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Find Our Beer",
  description: "Bars, restaurants, golf clubs and shops around Myrtle Beach that pour or sell our beer.",
};

export default function FindBeerPage() {
  return (
    <section className="pb-20 pt-12 lg:pt-16">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Find Beer"
          title="Where to find us around the Grand Strand"
          lead="On tap and in cans from Pawleys Island to Little River. Partner names are placeholders until accounts are signed."
        />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <PhotoPlaceholder label="interactive map of partner locations along the Grand Strand goes here" className="aspect-[4/5]" />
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
