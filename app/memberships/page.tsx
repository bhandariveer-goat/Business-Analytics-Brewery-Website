import type { Metadata } from "next";
import Link from "next/link";
import { SixPack } from "@/components/can/SixPack";
import { LegalNote } from "@/components/site/LegalNote";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { CheckIcon } from "@/components/ui/icons";
import { Container, SectionHeading } from "@/components/ui/layout";
import { CORE_BEERS, CURRENT_SEASONAL } from "@/data/beers";
import { CLUB_FAQ, CLUB_FREQUENCIES, TRADE_CUTOFF_DAYS, CLUB_PERKS, CLUB_TIERS, TRADE_FAQ, TRADE_PERKS, TRADE_SCHEDULES, clubQuote } from "@/data/memberships";
import { CLUB, CLUB_PACK_PRICE, PRICES, SHIPPING_RATES, TRADE_TIERS } from "@/data/pricing";
import { money } from "@/lib/format";

export const metadata: Metadata = {
  title: "Memberships",
  description: "The Six-Pack Club for home and the Trade Program for bars, restaurants, hotels and golf clubs.",
};

const compare: [string, string, string][] = [
  ["Who it's for", "People who like our beer at home", "Bars, restaurants, hotels, golf clubs, venues"],
  ["What you get", "1, 2 or 4 six-packs of cans", "Kegs: 1/6, 1/2 or full barrels"],
  ["How often", "Every month or every other month", "Weekly, every two weeks or monthly"],
  ["Pricing", `${Math.round(CLUB.discount * 100)}% off one-time prices`, TRADE_TIERS.filter((t) => t.discount).reverse().map((t) => `${Math.round(t.discount * 100)}% off at ${t.minKegsPerMonth}+ kegs a month`).join(", ")],
  ["Choosing beers", "Brewers' mix, or pick every can", "Pick sizes and beers for each delivery"],
  ["Changes", "Skip, swap or cancel any time", `Change up to ${TRADE_CUTOFF_DAYS} days before each delivery`],
  ["Delivery", "Ship, local delivery or pickup", "Local delivery or pickup"],
  ["Seasonal releases", "A week before the public", "Guaranteed kegs of every release"],
  ["Extras", "Free pint each month, member nights", "Tap handles, table tents, a spot on our map"],
  ["How to join", "Sign up online in about two minutes", "Apply with your SC license number"],
];

export default function MembershipsPage() {
  const sample = [CURRENT_SEASONAL, CORE_BEERS[0], CORE_BEERS[1], CORE_BEERS[2], CORE_BEERS[3], CURRENT_SEASONAL];

  return (
    <>
      <section className="pb-14 pt-12 lg:pt-16">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Memberships"
            title="Two ways to keep our beer coming"
            lead="One for your fridge at home, one for your taps. Both put you first in line for every seasonal."
          />
        </Container>
      </section>

      <section aria-label="Plans" className="pb-16 lg:pb-24">
        <Container className="grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col rounded-[22px] border border-driftwood bg-shell p-6 sm:p-9">
            <p className="eyebrow text-slate">For people</p>
            <h2 className="mt-2 text-[2rem] sm:text-[2.4rem]">Six-Pack Club</h2>
            <p className="mt-3 text-harbor">A box of our beer every month or every other month. Ship it, have it delivered, or grab it at the garden.</p>
            <div className="mt-6 rounded-xl bg-dune px-[10%] pb-[4%] pt-[6%]">
              <SixPack beers={sample} title="Club Box" className="w-full" />
            </div>
            <p className="mt-6">
              <span className="font-serif text-[2.2rem]">{money(CLUB_PACK_PRICE)}</span>
              <span className="text-harbor"> per six-pack</span>
              <span className="ml-2 text-slate line-through">{money(PRICES.sixPack)}</span>
            </p>
            <ul className="mt-5 flex-1 space-y-2.5">
              {CLUB_PERKS.map((p) => (
                <li key={p} className="flex gap-3">
                  <CheckIcon className="mt-0.5 size-5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
            <ButtonLink href="/memberships/join" size="lg" className="mt-8">
              Join the Six-Pack Club
            </ButtonLink>
          </article>

          <article className="on-navy flex flex-col rounded-[22px] bg-navy p-6 text-shell sm:p-9">
            <p className="eyebrow text-[#9fb0c6]">For businesses</p>
            <h2 className="mt-2 text-[2rem] sm:text-[2.4rem]">Trade Program</h2>
            <p className="mt-3 text-[#d7dee8]">A standing keg order for bars, restaurants, hotels and golf clubs, with volume pricing and first claim on every seasonal.</p>
            <div className="mt-6 grid grid-cols-3 gap-px overflow-hidden rounded-xl bg-white/15">
              {TRADE_TIERS.slice()
                .reverse()
                .map((t) => (
                  <div key={t.label} className="bg-[#1b3459] p-4">
                    <p className="font-serif text-[1.8rem]">{t.discount ? `${Math.round(t.discount * 100)}%` : "List"}</p>
                    <p className="mt-1 text-sm text-[#b9c4d4]">{t.label}</p>
                  </div>
                ))}
            </div>
            <p className="mt-4 text-sm text-[#b9c4d4]">Deliveries: {TRADE_SCHEDULES.map((s) => s.label.toLowerCase()).join(", ")}.</p>
            <ul className="mt-6 flex-1 space-y-2.5 text-[#e5eaf1]">
              {TRADE_PERKS.map((p) => (
                <li key={p} className="flex gap-3">
                  <CheckIcon className="mt-0.5 size-5 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>
            <ButtonLink href="/wholesale#apply" variant="light" size="lg" className="mt-8">
              Apply for a trade account
            </ButtonLink>
          </article>
        </Container>
      </section>

      <section aria-labelledby="savings-title" className="border-t border-driftwood bg-dune py-16 lg:py-24">
        <Container>
          <SectionHeading
            id="savings-title"
            eyebrow="Six-Pack Club savings"
            title="What you save, in dollars"
            lead={`Compared with buying the same six-packs one at a time and shipping them home. Shipping is ${money(SHIPPING_RATES.flatRatePerSixPack)} per six-pack for one-time orders and free for members at ${SHIPPING_RATES.clubFreeShippingMinPacks}+ packs.`}
          />
          <div className="mt-10 overflow-x-auto rounded-[var(--radius-card)] border border-driftwood bg-shell">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">Six-Pack Club price per shipment compared with one-time purchases, shipped</caption>
              <thead>
                <tr className="border-b border-driftwood text-sm text-slate">
                  <th scope="col" className="px-5 py-4 font-semibold">Plan</th>
                  <th scope="col" className="px-5 py-4 font-semibold">One-time, shipped</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Member, shipped</th>
                  <th scope="col" className="px-5 py-4 font-semibold">You save per box</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Per year, {CLUB_FREQUENCIES[0].short}</th>
                </tr>
              </thead>
              <tbody>
                {CLUB_TIERS.map((t) => {
                  const q = clubQuote(t.packs, "ship");
                  return (
                    <tr key={t.packs} className="border-b border-driftwood last:border-0">
                      <th scope="row" className="px-5 py-4 font-semibold">
                        {t.name}
                      </th>
                      <td className="px-5 py-4 tabular-nums text-harbor">
                        {money(q.oneTimeSubtotal + q.oneTimeShipping)}
                        <span className="block text-xs text-slate">
                          {money(q.oneTimeSubtotal)} + {money(q.oneTimeShipping)} shipping
                        </span>
                      </td>
                      <td className="px-5 py-4 tabular-nums">
                        {money(q.memberSubtotal + q.memberShipping)}
                        <span className="block text-xs text-slate">{q.memberShipping ? `${money(q.memberSubtotal)} + ${money(q.memberShipping)} shipping` : "Free shipping"}</span>
                      </td>
                      <td className="px-5 py-4 font-semibold tabular-nums text-success">{money(q.savingsPerShipment)}</td>
                      <td className="px-5 py-4 font-semibold tabular-nums">{money(q.savingsPerShipment * 12)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate">
            Picking up at the garden? Members still save {money(PRICES.sixPack - CLUB_PACK_PRICE)} on every six-pack. Prices are placeholders for the business plan.
          </p>
        </Container>
      </section>

      <section aria-labelledby="compare-title" className="py-16 lg:py-24">
        <Container>
          <SectionHeading id="compare-title" eyebrow="Side by side" title="Compare the two plans" />
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">Six-Pack Club compared with the Trade Program</caption>
              <thead>
                <tr className="border-b-2 border-navy">
                  <th scope="col" className="w-[22%] py-4 pr-4 text-sm font-semibold text-slate">
                    <span className="sr-only">Feature</span>
                  </th>
                  <th scope="col" className="py-4 pr-4 font-serif text-[1.3rem] font-normal">Six-Pack Club</th>
                  <th scope="col" className="py-4 font-serif text-[1.3rem] font-normal">Trade Program</th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([row, a, b]) => (
                  <tr key={row} className="border-b border-driftwood">
                    <th scope="row" className="py-4 pr-4 align-top text-sm font-semibold text-slate">
                      {row}
                    </th>
                    <td className="py-4 pr-4 align-top">{a}</td>
                    <td className="py-4 align-top">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <section aria-labelledby="faq-title" className="border-t border-driftwood py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading id="faq-title" eyebrow="Questions" title="Six-Pack Club FAQ" />
            <p className="mt-4 text-harbor">
              Already a member?{" "}
              <Link href="/account" className="font-semibold text-navy underline underline-offset-2">
                Manage your membership
              </Link>
            </p>
          </div>
          <div>
            <Faq items={CLUB_FAQ} />
            <h3 className="mb-4 mt-12 text-[1.5rem]">Trade Program</h3>
            <Faq items={TRADE_FAQ} />
          </div>
        </Container>
        <Container>
          <LegalNote className="mt-14" />
        </Container>
      </section>
    </>
  );
}
