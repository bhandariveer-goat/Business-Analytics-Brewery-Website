import Link from "next/link";
import { Can } from "@/components/can/Can";
import { CURRENT_SEASON, SEASONS, SEASON_ORDER, SEASONAL_BEERS } from "@/data/beers";

/** The four seasonal cans in order, with the current one marked. */
export function SeasonRow() {
  return (
    <ol className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
      {SEASON_ORDER.map((season, i) => {
        const beer = SEASONAL_BEERS.find((b) => b.season === season)!;
        const current = season === CURRENT_SEASON;
        return (
          <li key={season} data-reveal className="group relative text-center" style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
            <div className={`mx-auto flex aspect-[3/4] w-full max-w-[190px] items-end justify-center rounded-[var(--radius-card)] pb-[9%] ${current ? "bg-shell ring-1 ring-driftwood" : ""}`}>
              <Can beer={beer} labelled={false} className={`can-hover h-auto w-[62%] ${current ? "" : "opacity-80"}`} />
            </div>
            <p className="eyebrow mt-3" style={{ color: beer.colors.ink }}>
              {SEASONS[season].label}
              {current && " · Now"}
            </p>
            <p className="mt-1 font-serif text-[1.1rem]">
              <Link href={`/beers/${beer.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {beer.canName.join(" ")}
              </Link>
            </p>
            <p className="text-sm text-slate">{SEASONS[season].months}</p>
          </li>
        );
      })}
    </ol>
  );
}
