import Link from "next/link";
import { BeerCard } from "@/components/beer/BeerCard";
import { AddSixPackButton } from "@/components/beer/AddSixPack";
import { Can } from "@/components/can/Can";
import { SixPack } from "@/components/can/SixPack";
import { FlavorShowcase } from "@/components/home/FlavorShowcase";
import { SeasonRow } from "@/components/home/SeasonRow";
import { Newsletter } from "@/components/site/Newsletter";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Photo, SectionHeading } from "@/components/ui/layout";
import { AccessIcon, ArrowRight, ClockIcon, KidIcon, PinIcon } from "@/components/ui/icons";
import { AVAILABLE_BEERS, CORE_BEERS, CURRENT_SEASON, CURRENT_SEASONAL, SEASONAL_BEERS, SEASONS, SEASON_ORDER } from "@/data/beers";
import { CLUB_PACK_PRICE, PRICES } from "@/data/pricing";
import { clubQuote } from "@/data/memberships";
import { SITE, fullAddress } from "@/data/site";
import { money } from "@/lib/format";

export default function HomePage() {
  const seasonal = CURRENT_SEASONAL;
  const twoPack = clubQuote(2, "ship");
  const nextSeason = SEASON_ORDER[(SEASON_ORDER.indexOf(CURRENT_SEASON) + 1) % 4];
  const nextSeasonal = SEASONAL_BEERS.find((b) => b.season === nextSeason)!;

  return (
    <>
      <FlavorShowcase />

      {/* Who we are, in one breath */}
      <section aria-labelledby="intro-title" className="py-16 lg:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <h2 id="intro-title" data-reveal className="text-[2.1rem] leading-[1.08] sm:text-[3rem]">
            Beer from South Carolina farms, and a garden for the whole family.
          </h2>
          <div data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <p className="text-lg text-harbor">
              Four beers we pour all year, plus seasonals brewed with fruit from small South Carolina farms. The kitchen cooks from the same farms. Kids, grandparents and leashed dogs are all welcome.
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm text-slate">
              <ClockIcon className="size-4" />
              Open every day from {SITE.hours[0].open}, and kids are welcome until {SITE.familyHoursEnd}
            </p>
          </div>
        </Container>
      </section>

      {/* Seasonal feature */}
      <section aria-labelledby="seasonal-title" className="bg-dune py-16 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div data-reveal className="relative mx-auto w-full max-w-[540px]">
              <SixPack beers={[seasonal]} className="w-full" />
            </div>
            <div className="max-w-[540px]">
              <p className="eyebrow flex items-start gap-2" style={{ color: seasonal.colors.ink }}>
                <span className="mt-[0.3em] size-2 shrink-0 rounded-full" style={{ background: seasonal.colors.band }} aria-hidden="true" />
                {SEASONS[CURRENT_SEASON].label} seasonal · {seasonal.availability}
              </p>
              <h2 id="seasonal-title" className="mt-4 text-[2rem] sm:text-[2.75rem]">
                {seasonal.name}
              </h2>
              <p className="mt-2 font-medium text-slate">
                {seasonal.style} · {seasonal.abv.toFixed(1)}% ABV
              </p>
              <p className="mt-5 text-[1.05rem] text-harbor">{seasonal.description[0]}</p>
              <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-driftwood py-5 text-sm">
                <div>
                  <dt className="text-slate">Grown at</dt>
                  <dd className="mt-0.5 font-semibold">
                    {seasonal.farm.name}, {seasonal.farm.location}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate">Good with</dt>
                  <dd className="mt-0.5 font-semibold">{seasonal.pairings.slice(0, 2).join(", ")}</dd>
                </div>
              </dl>
              <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-start">
                <AddSixPackButton beer={seasonal} />
                <ButtonLink href={`/beers/${seasonal.slug}`} variant="quiet" className="sm:mt-3.5">
                  Read about this beer
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="mt-20 border-t border-driftwood pt-12">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading eyebrow="Four seasons, seven seasonals" title="New flavors every three months" lead="Each season brings new beers made with fruit from small farms in the region. The farm is printed on every can." />
            </div>
            <SeasonRow />
          </div>
        </Container>
      </section>

      {/* Beer grid */}
      <section aria-labelledby="beers-title" className="py-16 lg:py-24">
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading id="beers-title" eyebrow="On tap and in cans" title="What we're pouring now" />
            <ButtonLink href="/beers" variant="secondary" className="self-start sm:self-auto">
              All beers <ArrowRight className="size-4" />
            </ButtonLink>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
            {AVAILABLE_BEERS.map((beer, i) => (
              <BeerCard key={beer.slug} beer={beer} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* Farm to can */}
      <section aria-labelledby="farm-title" className="border-t border-driftwood py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="grid gap-4 sm:grid-cols-[1.4fr_1fr] lg:sticky lg:top-28 lg:self-start">
            <Photo
              src="/images/farm-satsumas.jpg"
              alt="Hands picking ripe satsumas into a wooden crate between rows of citrus trees"
              className="aspect-[4/5] sm:row-span-2"
              position="38% 50%"
              caption="Picking fruit for this season's beer"
            />
            <Photo src="/images/brewer-zest.jpg" alt="A brewer pouring fresh citrus zest into a steaming steel kettle" className="hidden aspect-square sm:block" position="68% 50%" sizes="25vw" />
            <div className="relative hidden aspect-square items-end justify-center gap-1 overflow-hidden rounded-[var(--radius-card)] bg-navy px-4 pb-5 pt-8 sm:flex">
              <Can beer={seasonal} labelled={false} cold className="relative z-10 h-full w-auto" />
              <Can beer={CORE_BEERS[0]} labelled={false} className="-ml-[18%] h-[86%] w-auto opacity-90" />
            </div>
          </div>
          <div>
            <SectionHeading id="farm-title" eyebrow="Farm to can" title="We know the people who grow our fruit" />
            <div className="prose-body mt-6 max-w-[560px] text-[1.05rem] text-harbor">
              <p>
                A lot of fruit beer is made with purée shipped in a drum. Ours starts in a field we can drive to. Each season we buy from small farms in the region, pick up the fruit ourselves, and put the farm&apos;s name on the can.
              </p>
              <p>
                That means the beer changes a little each year with the harvest. A wet spring makes softer berries. We think that&apos;s the point.
              </p>
            </div>
            <ol className="mt-10 grid gap-0 border-l border-driftwood">
              {[
                { day: "Day 0", title: "Picked", body: "The farm picks to order. We collect it the same afternoon in our own refrigerated van." },
                { day: "Day 1", title: "In the tank", body: "Fruit goes into the beer within 48 hours of picking, zested, juiced or whole depending on the style." },
                { day: "Days 14 to 28", title: "Canned and dated", body: "We can it here, on our own line, and print the canned-on date on the bottom of every can." },
                { day: "Same week", title: "On tap in the garden", body: "Six-Pack Club members get the first cans. The garden gets the first keg." },
              ].map((step) => (
                <li key={step.title} className="relative pb-8 pl-8 last:pb-0">
                  <span className="absolute -left-[5px] top-1.5 size-[9px] rounded-full bg-navy" aria-hidden="true" />
                  <p className="eyebrow text-slate">{step.day}</p>
                  <h3 className="mt-1 text-[1.3rem]">{step.title}</h3>
                  <p className="mt-1 text-harbor">{step.body}</p>
                </li>
              ))}
            </ol>
            <ButtonLink href="/about#farms" variant="quiet" className="mt-10">
              Meet our farm partners
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* Membership teaser */}
      <section aria-labelledby="club-title" className="on-navy bg-navy py-16 text-shell lg:py-24">
        <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-[#9fb0c6]">Membership</p>
            <h2 id="club-title" className="mt-3 text-[2rem] sm:text-[2.75rem]">
              The Six-Pack Club
            </h2>
            <p className="mt-4 max-w-[520px] text-[1.05rem] text-[#d7dee8]">
              A box of our beer every month or every other month, with the new seasonal in it before anyone else can buy it. Pick the cans yourself or let our brewers pick.
            </p>
            <div className="mt-8 grid max-w-[520px] grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] bg-white/15">
              <div className="bg-navy p-5">
                <p className="text-sm text-[#b9c4d4]">Members pay</p>
                <p className="mt-1 font-serif text-[2rem]">{money(CLUB_PACK_PRICE)}</p>
                <p className="text-sm text-[#b9c4d4]">a six-pack, instead of {money(PRICES.sixPack)}</p>
              </div>
              <div className="bg-navy p-5">
                <p className="text-sm text-[#b9c4d4]">On 2 packs a month, shipped</p>
                <p className="mt-1 font-serif text-[2rem]">{money(twoPack.savingsPerShipment)}</p>
                <p className="text-sm text-[#b9c4d4]">saved per box, with free shipping</p>
              </div>
            </div>
            <ul className="mt-8 space-y-2 text-[#d7dee8]">
              <li>One free pint at the garden every month</li>
              <li>First access to every seasonal release</li>
              <li>Skip a month or cancel any time</li>
            </ul>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/memberships/join" variant="light" size="lg">
                Join the Six-Pack Club
              </ButtonLink>
              <ButtonLink href="/memberships" size="lg" className="border border-white/40 bg-transparent hover:bg-white/10">
                Compare plans
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-[#b9c4d4]">
              Run a bar, restaurant or golf club?{" "}
              <Link href="/wholesale" className="font-semibold text-shell underline underline-offset-2">
                See the Trade Program
              </Link>
            </p>
          </div>
          <div className="mx-auto w-full max-w-[480px] rounded-[22px] bg-[#1b3459] p-6 sm:p-10">
            <SixPack beers={[seasonal, CORE_BEERS[0], CORE_BEERS[1], CORE_BEERS[2], CORE_BEERS[3], seasonal]} title="Club Box" className="w-full" />
          </div>
        </Container>
      </section>

      {/* Visit */}
      <section aria-labelledby="visit-title" className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <Photo
              src="/images/hero-beach.jpg"
              alt="The beach near the brewery at sunset, with sea oats on the dunes"
              className="aspect-[4/3] lg:aspect-auto lg:min-h-[480px]"
              position="30% 60%"
              caption="Come straight from the beach. Sandy feet are welcome."
            />
            <div>
              <SectionHeading id="visit-title" eyebrow="Visit" title="Bring the whole crew" lead="Picnic tables under shade sails, a fenced play area, lawn games, and a kitchen that does more than pretzels." />
              <ul className="mt-8 grid gap-5">
                <li className="flex gap-4">
                  <PinIcon className="mt-0.5 size-5 shrink-0" />
                  <div>
                    <p className="font-semibold">{fullAddress()}</p>
                    <p className="text-sm text-slate">Free parking, bike racks and a golf-cart lane</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <ClockIcon className="mt-0.5 size-5 shrink-0" />
                  <div>
                    {SITE.hours.map((h) => (
                      <p key={h.days}>
                        <span className="font-semibold">{h.days}:</span> {h.open} to {h.close}
                      </p>
                    ))}
                  </div>
                </li>
                <li className="flex gap-4">
                  <KidIcon className="mt-0.5 size-5 shrink-0" />
                  <p>Kids welcome with an adult until {SITE.familyHoursEnd} We have high chairs, a kids&apos; menu and a changing table in both restrooms.</p>
                </li>
                <li className="flex gap-4">
                  <AccessIcon className="mt-0.5 size-5 shrink-0" />
                  <p>Step-free entry, firm paths through the garden and accessible tables in the shade.</p>
                </li>
              </ul>
              <ButtonLink href="/visit" size="lg" className="mt-9">
                Plan your visit
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Newsletter */}
      <section aria-labelledby="news-title" className="border-t border-driftwood bg-dune py-16 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="flex items-center gap-6">
            <Can beer={nextSeasonal} labelled={false} className="hidden w-20 shrink-0 sm:block" />
            <div>
              <h2 id="news-title" className="text-[1.75rem] sm:text-[2.25rem]">
                Hear about the next seasonal first
              </h2>
              <p className="mt-3 text-harbor">{nextSeasonal.canName.join(" ")} comes back in {SEASONS[nextSeason].months.split(" to ")[0]}. We&apos;ll tell you the week it&apos;s canned.</p>
            </div>
          </div>
          <Newsletter />
        </Container>
      </section>
    </>
  );
}
