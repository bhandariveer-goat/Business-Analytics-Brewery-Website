import type { Beer } from "@/data/beers";
import { Palmetto, Waves } from "@/components/brand/Crest";
import { BeerIllustration } from "./illustrations";
import { CAN_H, CAN_OUTLINE, CAN_W, DEF, LABEL_BOTTOM, LABEL_TOP } from "./geometry";

/**
 * The can label system. Same grid on every can:
 *   crest, beer name, style + ABV, color band with illustration, farm.
 * Only the band color, illustration and words change per beer.
 */

const LABEL = "#FBF8F1";
const NAVY = "#13294B";
const SLATE = "#5B6880";

function nameFontSize(lines: string[]) {
  const longest = Math.max(...lines.map((l) => l.length));
  return Math.min(19, 96 / (longest * 0.6));
}

function styleLine(beer: Beer) {
  return `${beer.canStyle} · ${beer.abv.toFixed(1)}%`.toUpperCase();
}

/** The can drawing as an SVG group in a 120 x 224 box, for use inside other SVGs. */
/** Deterministic condensation beads, so server and browser draw the same drops. */
function drops(seed: number) {
  let x = seed * 9301 + 49297;
  const rand = () => {
    x = (x * 9301 + 49297) % 233280;
    return x / 233280;
  };
  return Array.from({ length: 46 }, () => {
    const r = 0.5 + rand() * 1.5;
    return { cx: 8 + rand() * 104, cy: 30 + rand() * 170, rx: r * 0.85, ry: r, o: 0.35 + rand() * 0.5 };
  });
}

export function CanArt({ beer, shadow = true, cold = false }: { beer: Beer; shadow?: boolean; cold?: boolean }) {
  const lines = beer.canName;
  const size = nameFontSize(lines);
  const nameY = lines.length === 1 ? 97 : 88;
  const style = styleLine(beer);
  const styleSize = Math.min(5, 90 / (style.length * 0.78));
  const farm = beer.farm.name;
  const farmSize = Math.min(8.4, 84 / (farm.length * 0.56));

  return (
    <g>
      {shadow && (
        <>
          <ellipse cx="60" cy="219.5" rx="70" ry="7" fill={`url(#${DEF.shadow})`} />
          <ellipse cx="60" cy="218.6" rx="47" ry="2.6" fill="#06111f" opacity="0.38" />
        </>
      )}

      {/* Aluminum body (shows at the neck and base) */}
      <path d={CAN_OUTLINE} fill={`url(#${DEF.metal})`} />

      <g clipPath={`url(#${DEF.clip})`}>
        {/* Matte label stock */}
        <rect x="0" y={LABEL_TOP} width={CAN_W} height={LABEL_BOTTOM - LABEL_TOP} fill={LABEL} />
        {/* Thin band-color stripe under the neck */}
        <rect x="0" y={LABEL_TOP} width={CAN_W} height="2.6" fill={beer.colors.band} />

        {/* Compact crest */}
        <g transform="translate(48.5 33) scale(0.23)">
          <circle cx="50" cy="50" r="47" fill="none" stroke={NAVY} strokeWidth="3.2" />
          <g transform="translate(50 50) scale(0.8) translate(-50 -54)" style={{ ["--crest-bg" as string]: LABEL }}>
            <Palmetto color={NAVY} />
            <Waves color={NAVY} y={87} width={2.2} />
          </g>
        </g>
        <text
          x="60"
          y="64"
          textAnchor="middle"
          fill={NAVY}
          style={{ fontFamily: "var(--font-sans)", fontSize: 3.7, fontWeight: 600, letterSpacing: "0.2em" }}
        >
          MYRTLE BEACH BREWING CO.
        </text>

        {/* Beer name */}
        <text
          x="60"
          y={nameY}
          textAnchor="middle"
          fill={NAVY}
          style={{ fontFamily: "var(--font-serif)", fontSize: size, letterSpacing: "-0.01em" }}
        >
          {lines.map((line, i) => (
            <tspan key={line} x="60" dy={i === 0 ? 0 : size * 1.02}>
              {line}
            </tspan>
          ))}
        </text>

        {/* Style + ABV */}
        <text
          x="60"
          y="119"
          textAnchor="middle"
          fill={SLATE}
          style={{ fontFamily: "var(--font-sans)", fontSize: styleSize, fontWeight: 600, letterSpacing: "0.14em" }}
        >
          {style}
        </text>

        {/* Color band with illustration medallion */}
        <rect x="0" y="128" width={CAN_W} height="40" fill={beer.colors.band} />
        <circle cx="60" cy="148" r="16.5" fill={LABEL} />
        <circle cx="60" cy="148" r="14.6" fill="none" stroke={beer.colors.band} strokeWidth="0.5" />
        <g transform="translate(46.4 134.4) scale(0.68)">
          <BeerIllustration kind={beer.illustration} main={beer.colors.illo} second={beer.colors.illo2} />
        </g>

        {/* Farm */}
        <text
          x="60"
          y="180"
          textAnchor="middle"
          fill={SLATE}
          style={{ fontFamily: "var(--font-sans)", fontSize: 3.8, fontWeight: 600, letterSpacing: "0.22em" }}
        >
          GROWN AT
        </text>
        <text
          x="60"
          y="189.5"
          textAnchor="middle"
          fill={NAVY}
          style={{ fontFamily: "var(--font-serif)", fontSize: farmSize }}
        >
          {farm}
        </text>
        <text
          x="60"
          y="198"
          textAnchor="middle"
          fill={SLATE}
          style={{ fontFamily: "var(--font-sans)", fontSize: 3.2, fontWeight: 500, letterSpacing: "0.18em" }}
        >
          12 FL OZ · MYRTLE BEACH, SC
        </text>
      </g>

      {/* Condensation on a cold can */}
      {cold && (
        <g clipPath={`url(#${DEF.clip})`}>
          {drops(beer.slug.length + beer.abv * 10).map((d, i) => (
            <ellipse key={i} cx={d.cx} cy={d.cy} rx={d.rx} ry={d.ry} fill={`url(#${DEF.drop})`} opacity={d.o} />
          ))}
          <rect x="0" y="25" width="120" height="178" fill="#ffffff" opacity="0.05" />
        </g>
      )}

      {/* Cylinder light falloff, shoulder and base roll-off, studio highlight */}
      <path d={CAN_OUTLINE} fill={`url(#${DEF.shade})`} />
      <path d={CAN_OUTLINE} fill={`url(#${DEF.vshade})`} />
      <path d={CAN_OUTLINE} fill={`url(#${DEF.spec})`} />

      {/* Label edges where print meets bare metal */}
      <path d="M3.2 25.2 Q60 27.6 116.8 25.2" fill="none" stroke="#06111f" strokeOpacity="0.22" strokeWidth="0.5" />
      <path d="M3.2 202.8 Q60 205.4 116.8 202.8" fill="none" stroke="#06111f" strokeOpacity="0.22" strokeWidth="0.5" />
      {/* Necked-in base: a bright rolled edge and a dark dome lip */}
      <path d="M10 214.5 Q60 221.4 110 214.5" fill="none" stroke="#f2f5f8" strokeWidth="0.9" opacity="0.7" />
      <path d="M12.2 217.2 Q60 223.6 107.8 217.2" fill="none" stroke="#4b525c" strokeWidth="0.9" opacity="0.65" />

      {/* Lid: rolled chime, countersink, center panel, stay-on tab */}
      <ellipse cx="60" cy="9.2" rx="48.4" ry="5.5" fill="#7d858f" />
      <ellipse cx="60" cy="8.8" rx="48" ry="5.2" fill={`url(#${DEF.lid})`} />
      <path d="M12.4 8.4 A47.6 4.7 0 0 1 107.6 8.4" fill="none" stroke="#ffffff" strokeWidth="0.7" opacity="0.85" />
      <ellipse cx="60" cy="9.3" rx="43.2" ry="4.1" fill="#8a929c" />
      <ellipse cx="60" cy="9.5" rx="42" ry="3.85" fill={`url(#${DEF.lidInner})`} />
      <ellipse cx="60" cy="9.6" rx="40.5" ry="3.55" fill="none" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="0.4" />
      {/* Drink opening score */}
      <path d="M62.5 7.1 C66 6.6 74 6.7 76.5 7.6 C77.6 8.1 76.8 8.9 74.5 9 C70 9.2 64.5 9 62.6 8.5 Z" fill="none" stroke="#8a929c" strokeWidth="0.45" />
      {/* Tab */}
      <path d="M47.6 9.2 C47.2 7.4 50 6.7 55 6.8 L60.8 7 C62.6 7.1 62.9 7.6 62.8 8.6 C62.7 9.8 62 10.3 60.4 10.4 L54.6 10.6 C49.6 10.8 47.9 10.5 47.6 9.2 Z" fill="#d9dee3" stroke="#7d858f" strokeWidth="0.45" />
      <path d="M50 8.8 C50 8 51.6 7.6 54 7.7 L56.2 7.8 C57.2 7.9 57.2 9.5 56.2 9.6 L54 9.7 C51.6 9.8 50 9.6 50 8.8 Z" fill="#9aa2ab" />
      <ellipse cx="60.2" cy="8.7" rx="1.2" ry="0.75" fill="#aab1b9" stroke="#6f7782" strokeWidth="0.35" />
    </g>
  );
}

type CanProps = {
  beer: Beer;
  className?: string;
  /** Set false when the can is purely decorative next to a visible name. */
  labelled?: boolean;
  shadow?: boolean;
  /** Draw condensation beads, for hero shots. */
  cold?: boolean;
};

/** A single can, scaled to the width of its container. */
export function Can({ beer, className, labelled = true, shadow = true, cold = false }: CanProps) {
  return (
    <svg
      viewBox={`-10 0 ${CAN_W + 20} ${CAN_H + 4}`}
      className={className}
      role={labelled ? "img" : undefined}
      aria-label={labelled ? `Can of ${beer.name}, ${beer.style}, ${beer.abv.toFixed(1)}% ABV` : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      <CanArt beer={beer} shadow={shadow} cold={cold} />
    </svg>
  );
}
