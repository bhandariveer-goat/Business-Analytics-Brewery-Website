import { Palmetto, Waves } from "@/components/brand/Crest";
import type { Beer } from "@/data/beers";
import { DEF } from "./geometry";

/**
 * Overhead view of a shipped six-pack: recyclable kraft box, open flaps,
 * a molded pulp tray and six can lids. The band color of each beer shows on
 * the can's neck ring.
 */
export function ShippingBox({ beers, className = "" }: { beers: Beer[]; className?: string }) {
  const six = Array.from({ length: 6 }, (_, i) => beers[i % beers.length]);
  const cells = six.map((b, i) => ({ b, cx: 196 + (i % 3) * 104, cy: 218 + Math.floor(i / 3) * 104 }));
  return (
    <svg viewBox="0 0 600 470" className={className} role="img" aria-label="Overhead view of an open shipping box with six cans in a molded pulp tray">
      <defs>
        <radialGradient id="mbb-box-lid" cx="0.38" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#f7f9fb" />
          <stop offset="0.55" stopColor="#c9cfd6" />
          <stop offset="1" stopColor="#8b939d" />
        </radialGradient>
        <radialGradient id="mbb-pulp-cell" cx="0.5" cy="0.45" r="0.55">
          <stop offset="0.7" stopColor="#cfc6b4" />
          <stop offset="1" stopColor="#b7ad99" />
        </radialGradient>
        <pattern id="mbb-kraft" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#C9A47A" />
          <circle cx="1" cy="2" r="0.6" fill="#B8915F" opacity="0.6" />
          <circle cx="4" cy="5" r="0.5" fill="#D8B88E" opacity="0.7" />
        </pattern>
      </defs>
      {/* Soft shadow */}
      <ellipse cx="300" cy="440" rx="260" ry="18" fill={`url(#${DEF.shadow})`} />
      {/* Open flaps */}
      <path d="M92 110 L508 110 L560 40 L40 40 Z" fill="url(#mbb-kraft)" />
      <path d="M92 110 L508 110 L560 40 L40 40 Z" fill="#000" opacity="0.06" />
      <path d="M92 380 L508 380 L548 444 L52 444 Z" fill="url(#mbb-kraft)" />
      <path d="M92 380 L508 380 L548 444 L52 444 Z" fill="#000" opacity="0.14" />
      {/* Crest printed on the top flap */}
      <g transform="translate(278 50) scale(0.44)" style={{ ["--crest-bg" as string]: "#C9A47A" }}>
        <circle cx="50" cy="50" r="46" fill="none" stroke="#13294B" strokeWidth="3" />
        <g transform="translate(50 50) scale(0.8) translate(-50 -54)">
          <Palmetto color="#13294B" />
          <Waves color="#13294B" y={87} width={2.2} />
        </g>
      </g>
      <text x="300" y="104" textAnchor="middle" fill="#13294B" opacity="0.85" style={{ fontFamily: "var(--font-sans)", fontSize: 9, fontWeight: 600, letterSpacing: "0.24em" }}>
        MYRTLE BEACH BREWING CO. · PLEASE RECYCLE
      </text>
      {/* Box walls */}
      <rect x="92" y="110" width="416" height="270" fill="#B38B5D" />
      <rect x="104" y="122" width="392" height="246" fill="#A27C50" />
      {/* Pulp tray */}
      <rect x="110" y="132" width="380" height="228" rx="10" fill="#DDD5C4" />
      <rect x="110" y="132" width="380" height="228" rx="10" fill="none" stroke="#C7BEAC" strokeWidth="2" />
      {cells.map(({ b, cx, cy }, i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="47" fill="url(#mbb-pulp-cell)" />
          {/* Can seen from above: band-colored neck ring, rim, lid, tab */}
          <circle cx={cx + 2} cy={cy + 3} r="41" fill="#000" opacity="0.18" />
          <circle cx={cx} cy={cy} r="41" fill={b.colors.band} />
          <circle cx={cx} cy={cy} r="36" fill="#7f8792" />
          <circle cx={cx} cy={cy} r="34.5" fill="url(#mbb-box-lid)" />
          <circle cx={cx} cy={cy} r="29" fill="none" stroke="#8d949c" strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r="27.5" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="0.8" />
          <path d={`M${cx - 6} ${cy - 2} C${cx - 6} ${cy - 15} ${cx + 6} ${cy - 15} ${cx + 6} ${cy - 2} L${cx + 4} ${cy + 6} C${cx + 2} ${cy + 9} ${cx - 2} ${cy + 9} ${cx - 4} ${cy + 6} Z`} fill="#d5dade" stroke="#7d858f" strokeWidth="0.9" />
          <circle cx={cx} cy={cy - 9} r="3.2" fill="#9aa2ab" />
          <path d={`M${cx - 10} ${cy + 12} C${cx - 6} ${cy + 22} ${cx + 6} ${cy + 22} ${cx + 10} ${cy + 12}`} fill="none" stroke="#8d949c" strokeWidth="0.9" />
        </g>
      ))}
    </svg>
  );
}
