import type { Metadata } from "next";
import { Can } from "@/components/can/Can";
import { TradeApplication } from "@/components/membership/TradeApplication";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { CheckIcon } from "@/components/ui/icons";
import { Container, Photo, SectionHeading } from "@/components/ui/layout";
import { AVAILABLE_BEERS, BEERS, getBeer } from "@/data/beers";
import { TRADE_CUTOFF_DAYS, TRADE_FAQ, TRADE_PERKS } from "@/data/memberships";
import { KEGS, KEG_ORDER, TRADE_TIERS } from "@/data/pricing";
import { money } from "@/lib/format";

export const metadata: Metadata = {
  title: "For Bars & Restaurants",
  description: "Kegs, standing orders and volume pricing for bars, restaurants, hotels and golf clubs around Myrtle Beach.",
};

const KEG_USES: Record<string, string> = {
  sixth: "Rotating taps, a second seasonal handle, clubhouse grills",
  half: "Your main house beer, busy bars, events",
  barrel: "Festivals and high-volume venues. Two half barrels in one pickup",
};

const fullBarrel = BEERS.filter((b) => b.kegs.includes("barrel"));

export default function WholesalePage() {
  return (
    <>
      <section className="pb-16 pt-12 lg:pb-24 lg:pt-16">
        <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              as="h1"
              eyebrow="For bars, restaurants, hotels and golf clubs"
              title="Local beer on your taps, delivered on a schedule"
              lead="Our year-round beers are easy sellers on a beach town menu, and the seasonal gives your regulars something new four times a year. We deliver kegs ourselves within about 25 miles of the brewery."
            />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#apply" size="lg">
                Request a wholesale account
              </ButtonLink>
              <ButtonLink href="/find-beer" size="lg" variant="secondary">
                See who pours us
              </ButtonLink>
            </div>
          </div>
          <Photo src="/images/brewer-zest.jpg" alt="A brewer adding fresh citrus zest to a steel brew kettle" className="aspect-[4/3]" position="60% 50%" caption="Brewed at our sites in Greer, Barnwell and Newberry, and trucked to the coast." priority />
        </Container>
      </section>

      <section aria-labelledby="kegs-title" className="border-t border-driftwood bg-dune py-16 lg:py-24">
        <Container>
          <SectionHeading id="kegs-title" eyebrow="Kegs and barrels" title="Three sizes, all on a standard coupler" lead={`Every keg uses the US Sankey D coupler, the one most American bars already have. All beers come in 1/6 and 1/2 barrels. ${fullBarrel.map((b) => b.name).join(", ")} also come in full barrels.`} />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {KEG_ORDER.map((k) => (
              <div key={k} className="rounded-[var(--radius-card)] border border-driftwood bg-shell p-6">
                <p className="eyebrow text-slate">{KEGS[k].shortLabel}</p>
                <h3 className="mt-2 text-[1.5rem]">{KEGS[k].label}</h3>
                <p className="mt-1 text-harbor">
                  {KEGS[k].gallons} gallons · about {KEGS[k].pints} pints
                </p>
                <p className="mt-4 font-serif text-[1.8rem]">{money(KEGS[k].price)}</p>
                <p className="text-sm text-slate">list price, plus {money(KEGS[k].deposit)} refundable deposit</p>
                <p className="mt-4 border-t border-driftwood pt-4 text-sm text-harbor">Good for: {KEG_USES[k]}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-end justify-center gap-4 sm:gap-6">
            {AVAILABLE_BEERS.map((b) => (
              <div key={b.slug} className="w-16 text-center sm:w-24">
                <Can beer={b} labelled={false} className="w-full" />
                <p className="mt-2 text-xs font-semibold sm:text-sm">{b.canName.join(" ")}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="trade-title" className="py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="trade-title" eyebrow="Trade Program" title="A standing order you can change every week" />
            <div className="prose-body mt-6 text-[1.05rem] text-harbor">
              <p>
                Tell us which kegs you want and how often: weekly, every two weeks or monthly. We deliver on Tuesdays, swap your empties for full kegs, and bill you after each delivery.
              </p>
              <p>
                Busy weekend coming? Change the sizes and beers for any delivery up to {TRADE_CUTOFF_DAYS} days before it arrives, or skip it, from your dashboard. No phone tag.
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {TRADE_PERKS.map((p) => (
                <li key={p} className="flex gap-3">
                  <CheckIcon className="mt-0.5 size-5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[1.5rem]">Volume pricing</h3>
            <p className="mt-2 text-harbor">Based on the kegs in your standing order each month, any size.</p>
            <table className="mt-6 w-full text-left">
              <caption className="sr-only">Trade Program volume discounts</caption>
              <thead>
                <tr className="border-b-2 border-navy text-sm text-slate">
                  <th scope="col" className="py-3 font-semibold">Kegs a month</th>
                  <th scope="col" className="py-3 font-semibold">Discount</th>
                  <th scope="col" className="py-3 font-semibold">A 1/2 barrel costs</th>
                </tr>
              </thead>
              <tbody>
                {TRADE_TIERS.slice()
                  .reverse()
                  .map((t) => (
                    <tr key={t.label} className="border-b border-driftwood">
                      <th scope="row" className="py-4 font-semibold">
                        {t.label.replace(" a month", "")}
                      </th>
                      <td className="py-4">{t.discount ? `${Math.round(t.discount * 100)}% off list` : "List price"}</td>
                      <td className="py-4 tabular-nums">{money(KEGS.half.price * (1 - t.discount))}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
            <div className="mt-8 flex items-center gap-5 rounded-[var(--radius-card)] bg-dune p-5">
              <Can beer={getBeer("watermelon-blueberry")!} labelled={false} className="w-14 shrink-0" />
              <p className="text-harbor">
                <span className="font-semibold text-navy">Seasonal allocation.</span> Trade members get kegs of every seasonal set aside before it goes on sale to anyone else, so you won&apos;t run dry halfway through watermelon season.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section id="apply" aria-labelledby="apply-title" className="scroll-mt-24 border-t border-driftwood bg-dune py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div>
            <SectionHeading id="apply-title" eyebrow="Apply" title="Request a wholesale account" lead="It takes about five minutes. Have your South Carolina beer and wine permit number handy." />
            <div className="mt-10 hidden lg:block">
              <h3 className="mb-4 text-[1.3rem]">Questions</h3>
              <Faq items={TRADE_FAQ} />
            </div>
          </div>
          <div>
            <TradeApplication />
            <div className="mt-12 lg:hidden">
              <h3 className="mb-4 text-[1.3rem]">Questions</h3>
              <Faq items={TRADE_FAQ} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
