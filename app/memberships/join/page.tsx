import type { Metadata } from "next";
import Link from "next/link";
import { ClubJoin } from "@/components/membership/ClubJoin";
import { LegalNote } from "@/components/site/LegalNote";
import { Container, SectionHeading } from "@/components/ui/layout";
import { ArrowLeft } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Join the Six-Pack Club",
  description: "Sign up for monthly or every-other-month six-packs, shipped, delivered or picked up.",
};

export default function JoinPage() {
  return (
    <>
      <Container className="pt-6">
        <Link href="/memberships" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-harbor hover:text-navy">
          <ArrowLeft className="size-4" /> Memberships
        </Link>
      </Container>
      <section className="pb-20 pt-4">
        <Container>
          <SectionHeading as="h1" eyebrow="Six-Pack Club" title="Join the club" lead="Four short steps. You can change any of it later." />
          <div className="mt-10">
            <ClubJoin />
          </div>
          <LegalNote className="mt-14" />
        </Container>
      </section>
    </>
  );
}
