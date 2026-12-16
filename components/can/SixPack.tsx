import type { Beer } from "@/data/beers";
import { Palmetto, Waves } from "@/components/brand/Crest";
import { CanArt } from "./Can";
import { CAN_H, CAN_W, DEF } from "./geometry";

/**
 * Six-pack carrier view: matte navy paperboard basket, three cans in front,
 * three behind, the handle rising between the rows.
 *
 * Pass one beer for a single-flavor pack, or up to six for a mix.
 * Empty slots (mix builder) are drawn as outlines.
 */

const NAVY = "#13294B";
const CREAM = "#FBF8F1";

type SixPackProps = {
  beers: (Beer | null)[];
  /** Big name on the carrier. Defaults to the beer name, or "Mix Six". */
  title?: string;
  className?: string;
  label?: string;
};

function Slot({ x, y, beer, back }: { x: number; y: number; beer: Beer | null; back?: boolean }) {
  return (
    <svg x={x} y={y} width={CAN_W} height={CAN_H} viewBox={`0 0 ${CAN_W} ${CAN_H}`} overflow="visible">
      {beer ? (
        <>
          <CanArt beer={beer} shadow={false} />
          {back && <rect x="0" y="0" width={CAN_W} height={CAN_H} fill={NAVY} opacity="0.28" clipPath={`url(#${DEF.clip})`} />}
        </>
      ) : (
        <g>
          <ellipse cx="60" cy="9" rx="48" ry="5.2" fill="none" stroke="#9aa6b6" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M12 9 C12 14.5 3 16 3 25 L3 203" fill="none" stroke="#9aa6b6" strokeWidth="1.2" strokeDasharray="3 3" />
          <path d="M108 9 C108 14.5 117 16 117 25 L117 203" fill="none" stroke="#9aa6b6" strokeWidth="1.2" strokeDasharray="3 3" />
        </g>
      )}
    </svg>
  );
}

export function SixPack({ beers, title, className, label }: SixPackProps) {
  const slots: (Beer | null)[] = beers.length === 1 ? Array(6).fill(beers[0]) : [...beers, ...Array(6).fill(null)].slice(0, 6);
  const filled = slots.filter(Boolean) as Beer[];
  const unique = Array.from(new Map(filled.map((b) => [b.slug, b])).values());
  const single = unique.length === 1 && filled.length === 6 && beers.length === 1;
  const heading = title ?? (single ? unique[0].canName.join(" ") : "Mix Six");
  const headingSize = Math.min(30, 300 / (heading.length * 0.58));
  const front = slots.slice(0, 3);
  const back = slots.slice(3, 6);
  const bands = single ? [unique[0].colors.band] : unique.length ? unique.map((b) => b.colors.band) : ["#C9BB9F"];

  const aria =
    label ??
    (single
      ? `Six-pack carrier of ${unique[0].name}`
      : filled.length
        ? `Mix-and-match six-pack: ${filled.map((b) => b.name).join(", ")}`
        : "Empty six-pack carrier");

  return (
    <svg viewBox="0 0 420 336" className={className} role={aria ? "img" : undefined} aria-label={aria || undefined} aria-hidden={aria ? undefined : true}>
      {/* Ground shadow */}
      <ellipse cx="210" cy="322" rx="214" ry="12" fill={`url(#${DEF.shadow})`} />

      {/* Back row */}
      {back.map((b, i) => (
        <Slot key={`b${i}`} x={44 + i * 118} y={22} beer={b} back />
      ))}

      {/* Handle between the rows */}
      <path d="M160 150 L160 16 Q160 4 172 4 L248 4 Q260 4 260 16 L260 150 Z" fill={NAVY} />
      <rect x="182" y="13" width="56" height="15" rx="7.5" fill="#0b1a30" />
      <path d="M160 150 L160 16 Q160 4 172 4 L248 4 Q260 4 260 16 L260 150 Z" fill={`url(#${DEF.carrierShade})`} />

      {/* Front row */}
      {front.map((b, i) => (
        <Slot key={`f${i}`} x={32 + i * 118} y={38} beer={b} />
      ))}

      {/* Front panel */}
      <path d="M20 150 L400 150 L400 306 Q400 316 390 316 L30 316 Q20 316 20 306 Z" fill={NAVY} />
      <path d="M20 150 L400 150" stroke="#0b1a30" strokeWidth="1.4" />

      {/* Crest */}
      <g transform="translate(196 160) scale(0.28)" style={{ ["--crest-bg" as string]: NAVY }}>
        <circle cx="50" cy="50" r="47" fill="none" stroke={CREAM} strokeWidth="3" />
        <g transform="translate(50 50) scale(0.8) translate(-50 -54)">
          <Palmetto color={CREAM} />
          <Waves color={CREAM} y={87} width={2.2} />
        </g>
      </g>
      <text x="210" y="206" textAnchor="middle" fill={CREAM} style={{ fontFamily: "var(--font-sans)", fontSize: 8.5, fontWeight: 600, letterSpacing: "0.24em" }}>
        MYRTLE BEACH BREWING CO.
      </text>
      <text x="210" y={232 + headingSize * 0.3} textAnchor="middle" fill={CREAM} style={{ fontFamily: "var(--font-serif)", fontSize: headingSize }}>
        {heading}
      </text>
      <text x="210" y="272" textAnchor="middle" fill="#C9D3E0" style={{ fontFamily: "var(--font-sans)", fontSize: 8, fontWeight: 600, letterSpacing: "0.2em" }}>
        {single ? `${unique[0].canStyle.toUpperCase()} · 6 × 12 FL OZ CANS` : "ANY SIX · 6 × 12 FL OZ CANS"}
      </text>

      {/* Band color strip, split when it's a mix */}
      <g>
        {bands.map((c, i) => {
          const w = 380 / bands.length;
          return <rect key={`${c}-${i}`} x={20 + i * w} y="288" width={w + 0.5} height="12" fill={c} />;
        })}
      </g>
      <path d="M20 150 L400 150 L400 306 Q400 316 390 316 L30 316 Q20 316 20 306 Z" fill={`url(#${DEF.carrierShade})`} />
    </svg>
  );
}
