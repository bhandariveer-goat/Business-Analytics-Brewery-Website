import type { Metadata } from "next";
import { CartView } from "@/components/checkout/CartView";
import { Container } from "@/components/ui/layout";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <section className="pb-20 pt-12 lg:pt-16">
      <Container>
        <h1 className="mb-8 text-[2.15rem] sm:text-[3rem]">Your cart</h1>
        <CartView />
      </Container>
    </section>
  );
}
