import type { Metadata } from "next";
import { Dashboard } from "@/components/membership/Dashboard";
import { Container, SectionHeading } from "@/components/ui/layout";

export const metadata: Metadata = { title: "My Membership" };

export default function AccountPage() {
  return (
    <section className="pb-20 pt-12 lg:pt-16">
      <Container>
        <SectionHeading as="h1" eyebrow="Account" title="My Membership" lead="Change your cans, plan, delivery or address. Skip a box or cancel any time." />
        <div className="mt-10">
          <Dashboard />
        </div>
      </Container>
    </section>
  );
}
