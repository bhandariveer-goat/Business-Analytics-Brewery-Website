import { Can } from "@/components/can/Can";
import type { Beer } from "@/data/beers";

/**
 * Cans standing on the sand against a flat coastal sky.
 * Flat color only: sky, sun, water, sand.
 */
export function HeroScene({ center, left, right }: { center: Beer; left: Beer; right: Beer }) {
  return (
    <div
      className="relative aspect-[6/5] w-full overflow-hidden rounded-[22px] bg-[#d5e4ea] sm:aspect-[7/5] lg:aspect-[11/12]"
      role="img"
      aria-label={`Cans of ${left.name}, ${center.name} and ${right.name} standing on the sand in front of the ocean`}
    >
      {/* Sun */}
      <div className="absolute right-[12%] top-[10%] aspect-square w-[30%] rounded-full bg-[#f3dcae]" />
      {/* Water */}
      <svg className="absolute inset-x-0 bottom-0 h-[44%] w-full" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
        <rect x="0" y="0" width="400" height="200" fill="#9fc2ce" />
        <path d="M0 0 H400" stroke="#86b0be" strokeWidth="2" />
        {[24, 46, 70].map((y, i) => (
          <path
            key={y}
            d={`M${-20 + i * 30} ${y} q12 -5 24 0 t24 0 M${140 + i * 20} ${y + 6} q12 -5 24 0 t24 0 t24 0 M${300 - i * 25} ${y - 4} q12 -5 24 0 t24 0`}
            stroke="#f3f7f8"
            strokeOpacity="0.55"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
        ))}
      </svg>
      {/* Sand */}
      <svg className="absolute inset-x-0 bottom-0 h-[24%] w-full" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 26 C60 10 130 6 200 14 C270 22 330 18 400 6 L400 100 L0 100 Z" fill="#eadcc0" />
        <path d="M0 26 C60 10 130 6 200 14 C270 22 330 18 400 6" stroke="#f7f2e8" strokeWidth="3" fill="none" />
      </svg>
      {/* Cans */}
      <div className="absolute inset-x-0 bottom-[7%] flex items-end justify-center">
        <Can beer={left} labelled={false} className="relative z-0 -mr-[3%] h-auto w-[24%] translate-y-[-4%]" />
        <Can beer={center} labelled={false} className="relative z-10 h-auto w-[30%]" />
        <Can beer={right} labelled={false} className="relative z-0 -ml-[3%] h-auto w-[24%] translate-y-[-4%]" />
      </div>
    </div>
  );
}
