import type { Metadata } from "next";
import { Confirmation } from "@/components/checkout/Confirmation";
import { Container } from "@/components/ui/layout";

export const metadata: Metadata = { title: "Order confirmed" };

export default function ConfirmationPage() {
  return (
    <section className="pb-20 pt-12 lg:pt-16">
      <Container>
        <Confirmation />
      </Container>
    </section>
  );
}
