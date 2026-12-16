import { Can } from "@/components/can/Can";
import { SixPack } from "@/components/can/SixPack";
import { AVAILABLE_BEERS, getBeer } from "@/data/beers";
import type { CartLine } from "@/lib/cart";

export function LineThumb({ line }: { line: CartLine }) {
  if (line.kind === "six-pack") {
    const beer = getBeer(line.beer)!;
    return (
      <div className="flex size-20 shrink-0 items-end justify-center rounded-xl bg-dune p-2 sm:size-24">
        <Can beer={beer} labelled={false} className="h-full w-auto" />
      </div>
    );
  }
  if (line.kind === "mix-six") {
    const list = AVAILABLE_BEERS.flatMap((b) => Array.from({ length: line.cans[b.slug] ?? 0 }, () => b));
    return (
      <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-dune p-1.5 sm:size-24">
        <SixPack beers={list} className="w-full" label="" />
      </div>
    );
  }
  const beer = getBeer(line.beer)!;
  return (
    <div className="relative flex size-20 shrink-0 items-end justify-center rounded-xl bg-dune p-2 sm:size-24" aria-hidden="true">
      <svg viewBox="0 0 64 80" className="h-full w-auto">
        <rect x="10" y="10" width="44" height="66" rx="6" fill="#C7CCD2" />
        <rect x="10" y="10" width="44" height="66" rx="6" fill="url(#mbb-carrier-shade)" />
        <rect x="8.5" y="22" width="47" height="3.5" rx="1.7" fill="#9aa1a9" />
        <rect x="8.5" y="60" width="47" height="3.5" rx="1.7" fill="#9aa1a9" />
        <rect x="18" y="32" width="28" height="20" rx="2" fill="#FBF8F1" />
        <rect x="18" y="46" width="28" height="6" fill={beer.colors.band} />
        <rect x="29" y="5" width="6" height="6" rx="1" fill="#8d949c" />
      </svg>
    </div>
  );
}
