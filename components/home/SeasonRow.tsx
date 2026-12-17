import Link from "next/link";
import { Can } from "@/components/can/Can";
import { CURRENT_SEASON, SEASONS, SEASON_ORDER, seasonalsFor } from "@/data/beers";

/** Each season's cans in order, with the current season marked. */
export function SeasonRow() {
  return (
    <ol className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
      {SEASON_ORDER.map((season, i) => {
        const beers = seasonalsFor(season);
        const beer = beers[0];
        const current = season === CURRENT_SEASON;
        return (
          <li key={season} data-reveal className="group relative text-center" style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
            <div className={`mx-auto flex aspect-[3/4] w-full max-w-[190px] items-end justify-center rounded-[var(--radius-card)] pb-[9%] ${current ? "bg-shell ring-1 ring-driftwood" : ""}`}>
              {beers.map((b, j) => (
                <Can key={b.slug} beer={b} labelled={false} className={`can-hover h-auto ${beers.length > 1 ? "w-[44%]" : "w-[62%]"} ${j > 0 ? "-ml-[6%]" : ""} ${current ? "" : "opacity-80"}`} />
              ))}
            </div>
            <p className="eyebrow mt-3" style={{ color: beer.colors.ink }}>
              {SEASONS[season].label}
              {current && " · Now"}
            </p>
            <p className="mt-1 font-serif text-[1.1rem]">
              {beers.map((b, j) => (
                <span key={b.slug}>
                  {j > 0 && <span className="text-slate"> · </span>}
                  <Link href={`/beers/${b.slug}`} className="underline-offset-2 hover:underline">
                    {b.name}
                  </Link>
                </span>
              ))}
            </p>
            <p className="text-sm text-slate">{SEASONS[season].months}</p>
          </li>
        );
      })}
    </ol>
  );
}
