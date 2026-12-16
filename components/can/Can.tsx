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
const METAL = "#C7CCD2";

function nameFontSize(lines: string[]) {
  const longest = Math.max(...lines.map((l) => l.length));
  return Math.min(19, 96 / (longest * 0.6));
}

function styleLine(beer: Beer) {
  return `${beer.canStyle} · ${beer.abv.toFixed(1)}%`.toUpperCase();
}

/** The can drawing as an SVG group in a 120 x 224 box, for use inside other SVGs. */
export function CanArt({ beer, shadow = true }: { beer: Beer; shadow?: boolean }) {
  const lines = beer.canName;
  const size = nameFontSize(lines);
  const nameY = lines.length === 1 ? 97 : 88;
  const style = styleLine(beer);
  const styleSize = Math.min(5, 90 / (style.length * 0.78));
  const farm = beer.farm.name;
  const farmSize = Math.min(8.4, 84 / (farm.length * 0.56));

  return (
    <g>
      {shadow && <ellipse cx="60" cy="219" rx="62" ry="6" fill={`url(#${DEF.shadow})`} />}

      {/* Aluminum body (shows at the neck and base) */}
      <path d={CAN_OUTLINE} fill={METAL} />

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

      {/* Cylinder shading over label and metal */}
      <path d={CAN_OUTLINE} fill={`url(#${DEF.shade})`} />
      {/* Base rim */}
      <path d="M10 214.5 Q60 221 110 214.5" fill="none" stroke="#8d949c" strokeWidth="0.8" opacity="0.8" />
      {/* Neck seam */}
      <path d="M3.4 25 Q60 27.2 116.6 25" fill="none" stroke="#0b1a30" strokeOpacity="0.12" strokeWidth="0.6" />

      {/* Lid */}
      <ellipse cx="60" cy="9" rx="48" ry="5.2" fill={`url(#${DEF.lid})`} />
      <ellipse cx="60" cy="9" rx="48" ry="5.2" fill="none" stroke="#8d949c" strokeWidth="0.9" />
      <ellipse cx="60" cy="9.4" rx="41" ry="3.7" fill="none" stroke="#9aa1a9" strokeWidth="0.7" />
      <path d="M52 8.6 C52 6.6 68 6.6 68 8.6 C68 10.8 52 10.8 52 8.6 Z" fill="#d5d9dd" stroke="#8d949c" strokeWidth="0.6" />
      <circle cx="60" cy="8.6" r="0.9" fill="#8d949c" />
    </g>
  );
}

type CanProps = {
  beer: Beer;
  className?: string;
  /** Set false when the can is purely decorative next to a visible name. */
  labelled?: boolean;
  shadow?: boolean;
};

/** A single can, scaled to the width of its container. */
export function Can({ beer, className, labelled = true, shadow = true }: CanProps) {
  return (
    <svg
      viewBox={`-4 0 ${CAN_W + 8} ${CAN_H}`}
      className={className}
      role={labelled ? "img" : undefined}
      aria-label={labelled ? `Can of ${beer.name}, ${beer.style}, ${beer.abv.toFixed(1)}% ABV` : undefined}
      aria-hidden={labelled ? undefined : true}
    >
      <CanArt beer={beer} shadow={shadow} />
    </svg>
  );
}
