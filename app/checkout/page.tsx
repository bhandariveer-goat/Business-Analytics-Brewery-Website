import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";
import { Container } from "@/components/ui/layout";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <section className="pb-20 pt-12 lg:pt-16">
      <Container>
        <h1 className="mb-8 text-[2.15rem] sm:text-[3rem]">Checkout</h1>
        <CheckoutView />
      </Container>
    </section>
  );
}
