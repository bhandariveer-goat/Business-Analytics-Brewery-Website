import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BeerCard, SeasonTag } from "@/components/beer/BeerCard";
import { BuyBox } from "@/components/beer/AddSixPack";
import { Can } from "@/components/can/Can";
import { SixPack } from "@/components/can/SixPack";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/layout";
import { ArrowLeft, LeafIcon } from "@/components/ui/icons";
import { BEERS, SEASONS, getBeer, isAvailable } from "@/data/beers";
import { KEGS } from "@/data/pricing";

export function generateStaticParams() {
  return BEERS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/beers/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const beer = getBeer(slug);
  if (!beer) return { title: "Beer not found" };
  return { title: beer.name, description: `${beer.style}, ${beer.abv.toFixed(1)}% ABV. ${beer.tagline}` };
}

export default async function BeerPage({ params }: PageProps<"/beers/[slug]">) {
  const { slug } = await params;
  const beer = getBeer(slug);
  if (!beer) notFound();

  const available = isAvailable(beer);
  const formats = ["6-pack of 12 oz cans", "Mix-and-match 6-pack", ...beer.kegs.map((k) => KEGS[k].label)];
  const others = BEERS.filter((b) => b.slug !== beer.slug && isAvailable(b)).slice(0, 4);

  return (
    <>
      <Container className="pt-6">
        <Link href="/beers" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-harbor hover:text-navy">
          <ArrowLeft className="size-4" /> All beers
        </Link>
      </Container>

      <section className="pb-16 pt-4 lg:pb-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex aspect-[5/6] items-end justify-center rounded-[22px] bg-dune px-[26%] pb-[8%] pt-[10%] sm:aspect-[5/5]">
              <Can beer={beer} className="h-full w-auto" />
            </div>
            <div className="mt-4 rounded-[22px] bg-dune px-[12%] py-[6%]">
              <SixPack beers={[beer]} className="w-full" />
            </div>
          </div>

          <div>
            <SeasonTag beer={beer} />
            <h1 className="mt-3 text-[2.3rem] sm:text-[3.1rem]">{beer.name}</h1>
            <p className="mt-2 text-lg font-medium text-slate">
              {beer.style} · {beer.abv.toFixed(1)}% ABV
            </p>
            <p className="mt-6 font-serif text-[1.35rem] leading-snug">{beer.tagline}</p>
            <div className="prose-body mt-5 text-[1.05rem] text-harbor">
              {beer.description.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-driftwood py-6">
              <div>
                <dt className="text-sm text-slate">Alcohol</dt>
                <dd className="mt-0.5 font-semibold">{beer.abv.toFixed(1)}% ABV</dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Available</dt>
                <dd className="mt-0.5 font-semibold">{beer.availability}</dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Farm partner</dt>
                <dd className="mt-0.5 font-semibold">{beer.farm.name}</dd>
                <dd className="text-sm text-harbor">
                  {beer.farm.crop}, {beer.farm.location}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Formats</dt>
                <dd className="mt-0.5 text-[0.95rem] font-semibold leading-snug">{formats.join(", ")}</dd>
              </div>
            </dl>

            <div className="mt-8">
              {available ? (
                <BuyBox beer={beer} />
              ) : (
                <div className="rounded-[var(--radius-card)] border border-driftwood bg-shell p-6">
                  <p className="font-serif text-[1.35rem]">Back in {SEASONS[beer.season!].months.split(" to ")[0]}</p>
                  <p className="mt-2 text-harbor">
                    This one is out of season. Six-Pack Club members get the first cans when it comes back, a week before the shop.
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href="/memberships">Join the Six-Pack Club</ButtonLink>
                    <ButtonLink href="/shop" variant="secondary">
                      Shop what&apos;s out now
                    </ButtonLink>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-12">
              <h2 className="text-[1.6rem]">Good with</h2>
              <ul className="mt-4 divide-y divide-driftwood border-y border-driftwood">
                {beer.pairings.map((p) => (
                  <li key={p} className="flex items-center gap-3 py-3">
                    <LeafIcon className="size-4 text-slate" />
                    {p}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-slate">
                Most of these are on the{" "}
                <Link href="/visit#menu" className="font-semibold text-navy underline underline-offset-2">
                  garden menu
                </Link>
                .
              </p>
            </div>

            <div className="mt-12 rounded-[var(--radius-card)] bg-dune p-6 sm:p-8">
              <h2 className="text-[1.6rem]">{beer.styleNote.title}</h2>
              <p className="mt-3 text-harbor">{beer.styleNote.body}</p>
            </div>
          </div>
        </Container>
      </section>

      <section aria-labelledby="more-title" className="border-t border-driftwood py-16 lg:py-20">
        <Container>
          <h2 id="more-title" className="text-[1.75rem] sm:text-[2.25rem]">
            Also pouring now
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
            {others.map((b) => (
              <BeerCard key={b.slug} beer={b} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
