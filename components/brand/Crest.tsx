import { DEF } from "@/components/can/geometry";

/**
 * Myrtle Beach Brewing Co. crest: a palmetto over three waves inside a
 * double ring. Drawn from scratch in SVG.
 *
 * `variant="full"` has ring text and is for sizes of about 96px and up.
 * `variant="compact"` drops the ring text so it reads at small sizes
 * (header, can tops, favicons).
 *
 * The ring-text arcs live in <CanDefs />, which the root layout renders once.
 */

type CrestProps = {
  variant?: "full" | "compact";
  /** Main ink color. */
  color?: string;
  /** Fill behind the mark. Use "none" for transparent. */
  background?: string;
  className?: string;
  title?: string;
};

export function Palmetto({ color = "currentColor" }: { color?: string }) {
  // Drawn in a 100 x 100 box. The crown sits at (50, 38).
  const frond = (angle: number, length: number, flip = false) => {
    const L = length;
    const d = `M0 0 C ${L * 0.3} -7, ${L * 0.7} -9, ${L} 3 C ${L * 0.72} -2.5, ${L * 0.35} -0.5, 0 2.6 Z`;
    return (
      <path
        key={`${angle}-${flip}`}
        d={d}
        transform={`translate(50 38) ${flip ? "scale(-1 1)" : ""} rotate(${angle})`}
        fill={color}
      />
    );
  };

  return (
    <g>
      {/* Trunk, slightly curved, with the criss-cross "boots" of a cabbage palmetto. */}
      <path
        d="M47.2 84 C47.9 70 48.4 55 48.7 39 L51.3 39 C51.7 55 52.3 70 53 84 Z"
        fill={color}
      />
      {[45, 50, 55, 60, 65, 70, 75, 80].map((y) => (
        <path
          key={y}
          d={`M48.3 ${y} L50 ${y + 1.8} L51.8 ${y}`}
          stroke="var(--crest-bg, #F7F2E8)"
          strokeWidth="0.7"
          strokeLinecap="round"
        />
      ))}
      {/* Fronds */}
      {frond(-72, 22)}
      {frond(-38, 27)}
      {frond(-8, 28)}
      {frond(22, 24)}
      {frond(-72, 22, true)}
      {frond(-38, 27, true)}
      {frond(-8, 28, true)}
      {frond(22, 24, true)}
      <path d="M50 38 C49 30 49.4 22 50 15 C50.8 22 51 30 50 38 Z" fill={color} />
      <circle cx="50" cy="39" r="2.6" fill={color} />
    </g>
  );
}

export function Waves({ color = "currentColor", y = 88, width = 1.6 }: { color?: string; y?: number; width?: number }) {
  const line = (yy: number, x0: number, x1: number) => {
    const seg = 10;
    let d = `M${x0} ${yy}`;
    for (let x = x0; x < x1 - 0.1; x += seg) {
      d += ` c${seg * 0.25} -2.4 ${seg * 0.25} -2.4 ${seg / 2} 0 s${seg * 0.25} 2.4 ${seg / 2} 0`;
    }
    return d;
  };
  return (
    <g fill="none" stroke={color} strokeWidth={width} strokeLinecap="round">
      <path d={line(y, 30, 70)} />
      <path d={line(y + 5.5, 35, 65)} />
    </g>
  );
}

export function Crest({
  variant = "full",
  color = "#13294B",
  background = "#F7F2E8",
  className,
  title = "Myrtle Beach Brewing Co. crest, established 2026, Myrtle Beach, South Carolina",
}: CrestProps) {
  const style = { ["--crest-bg" as string]: background === "none" ? "#F7F2E8" : background };

  if (variant === "compact") {
    return (
      <svg viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true} style={style}>
        <circle cx="50" cy="50" r="48" fill={background} stroke={color} strokeWidth="3" />
        <circle cx="50" cy="50" r="42.5" fill="none" stroke={color} strokeWidth="1" />
        <g transform="translate(50 50) scale(0.78) translate(-50 -54)">
          <Palmetto color={color} />
          <Waves color={color} y={87} width={2} />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 200 200" className={className} role={title ? "img" : undefined} aria-label={title || undefined} aria-hidden={title ? undefined : true} style={style}>
      <circle cx="100" cy="100" r="97" fill={background} stroke={color} strokeWidth="3" />
      <circle cx="100" cy="100" r="92" fill="none" stroke={color} strokeWidth="0.8" />
      <circle cx="100" cy="100" r="68" fill="none" stroke={color} strokeWidth="1.4" />
      <text
        fill={color}
        style={{ fontFamily: "var(--font-serif)", fontSize: 13, letterSpacing: "0.07em" }}
      >
        <textPath href={`#${DEF.crestTop}`} startOffset="50%" textAnchor="middle">
          MYRTLE BEACH BREWING CO.
        </textPath>
      </text>
      <text
        fill={color}
        style={{ fontFamily: "var(--font-sans)", fontSize: 9.6, fontWeight: 600, letterSpacing: "0.16em" }}
      >
        <textPath href={`#${DEF.crestBottom}`} startOffset="50%" textAnchor="middle">
          EST. 2026 · MYRTLE BEACH, SC
        </textPath>
      </text>
      {/* Small diamonds at 9 and 3 o'clock separate the two lines of ring text. */}
      <path d="M14 100 l3.2 -3.2 l3.2 3.2 l-3.2 3.2 Z" fill={color} />
      <path d="M179.6 100 l3.2 -3.2 l3.2 3.2 l-3.2 3.2 Z" fill={color} />
      <g transform="translate(100 100) scale(1.12) translate(-50 -55)">
        <Palmetto color={color} />
        <Waves color={color} y={88} width={1.7} />
      </g>
    </svg>
  );
}
