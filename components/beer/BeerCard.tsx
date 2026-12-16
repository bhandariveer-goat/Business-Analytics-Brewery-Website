import Link from "next/link";
import { Can } from "@/components/can/Can";
import { SEASONS, isAvailable, type Beer } from "@/data/beers";

export function SeasonTag({ beer }: { beer: Beer }) {
  if (beer.category === "core") {
    return <span className="eyebrow inline-flex items-center gap-1.5 text-slate">Year-round</span>;
  }
  const available = isAvailable(beer);
  return (
    <span className="eyebrow inline-flex items-start gap-1.5" style={{ color: beer.colors.ink }}>
      <span className="mt-[0.3em] size-2 shrink-0 rounded-full" style={{ background: beer.colors.band }} aria-hidden="true" />
      {SEASONS[beer.season!].label} seasonal{available ? ", out now" : ""}
    </span>
  );
}

export function BeerCard({ beer, headingLevel = "h3" }: { beer: Beer; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const available = isAvailable(beer);
  return (
    <article className="group relative flex flex-col">
      <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-[var(--radius-card)] bg-dune px-[22%] pb-[9%] pt-[12%] transition-colors duration-200 group-hover:bg-[#e9dfcb]">
        <Can beer={beer} labelled={false} className="h-full w-auto transition-transform duration-300 ease-[var(--ease-calm)] group-hover:-translate-y-1.5" />
        {!available && (
          <span className="absolute left-3 top-3 rounded-full bg-shell px-3 py-1 text-xs font-semibold text-harbor">
            Back {beer.availability.split(" to ")[0]}
          </span>
        )}
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        <SeasonTag beer={beer} />
        <H className="mt-2 text-[1.35rem] leading-tight">
          <Link href={`/beers/${beer.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {beer.name}
          </Link>
        </H>
        <p className="mt-1 text-sm font-medium text-slate">
          {beer.style} · {beer.abv.toFixed(1)}% ABV
        </p>
        <p className="mt-2 text-harbor">{beer.tagline}</p>
      </div>
    </article>
  );
}
