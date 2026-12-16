import type { Metadata } from "next";
import Link from "next/link";
import { MixBuilder } from "@/components/shop/MixBuilder";
import { Container, SectionHeading } from "@/components/ui/layout";
import { ArrowLeft } from "@/components/ui/icons";
import { LegalNote } from "@/components/site/LegalNote";

export const metadata: Metadata = {
  title: "Build a Mix Six",
  description: "Pick any six cans from the beers we have in stock.",
};

export default function MixSixPage() {
  return (
    <>
      <Container className="pt-6">
        <Link href="/shop" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-harbor hover:text-navy">
          <ArrowLeft className="size-4" /> Shop
        </Link>
      </Container>
      <section className="pb-16 pt-4 lg:pb-24">
        <Container>
          <SectionHeading as="h1" eyebrow="Mix and match" title="Build a Mix Six" lead="Any six cans from what's in stock. Try the seasonal next to the beers you already know." />
          <div className="mt-10">
            <MixBuilder />
          </div>
          <LegalNote className="mt-14" />
        </Container>
      </section>
    </>
  );
}
