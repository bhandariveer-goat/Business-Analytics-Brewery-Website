/**
 * Illustrated map of the Grand Strand, from Little River down to Pawleys Island.
 * Positions are approximate and drawn for legibility, not to survey scale.
 */

export const PLACES: Record<string, { x: number; y: number; label: string; anchor?: "start" | "end" }> = {
  "Little River": { x: 452, y: 78, label: "Little River", anchor: "end" },
  "North Myrtle Beach": { x: 404, y: 132, label: "North Myrtle Beach", anchor: "end" },
  Conway: { x: 166, y: 150, label: "Conway", anchor: "end" },
  "Carolina Forest": { x: 262, y: 206, label: "Carolina Forest", anchor: "end" },
  "Myrtle Beach": { x: 330, y: 246, label: "Myrtle Beach", anchor: "end" },
  "Surfside Beach": { x: 262, y: 330, label: "Surfside Beach", anchor: "end" },
  "Murrells Inlet": { x: 220, y: 374, label: "Murrells Inlet", anchor: "end" },
  "Pawleys Island": { x: 178, y: 430, label: "Pawleys Island", anchor: "end" },
};

/** Match an account's free-text area to a place on the map. */
export function placeFor(area: string) {
  const key = Object.keys(PLACES).find((k) => area.toLowerCase().includes(k.toLowerCase()));
  if (key) return PLACES[key];
  if (/ocean boulevard/i.test(area)) return PLACES["Myrtle Beach"];
  return null;
}

export function StrandMap({
  pins = [],
  brewery = true,
  className = "",
  title = "Map of the Grand Strand from Little River to Pawleys Island",
}: {
  pins?: { x: number; y: number; label?: string; highlight?: boolean }[];
  brewery?: boolean;
  className?: string;
  title?: string;
}) {
  const coast = "M520 30 C470 90 430 130 392 170 C350 214 318 262 286 306 C254 350 226 392 200 440 C186 468 172 500 160 540";
  return (
    <svg viewBox="0 0 560 540" className={className} role="img" aria-label={title}>
      {/* Land */}
      <rect width="560" height="540" fill="#EFE7D6" />
      {/* Ocean */}
      <path d={`${coast} L560 540 L560 30 Z`} fill="#CFE0E6" />
      {/* Swell lines */}
      <g fill="none" stroke="#FBF8F1" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${420 + i * 18} ${300 + i * 40} q10 -5 20 0 t20 0`} />
        ))}
      </g>
      {/* Beach edge */}
      <path d={coast} fill="none" stroke="#E2D6BE" strokeWidth="10" strokeLinecap="round" />
      <path d={coast} fill="none" stroke="#FBF8F1" strokeWidth="2.5" strokeLinecap="round" />
      {/* Intracoastal Waterway and Waccamaw River */}
      <path d="M470 40 C420 100 380 140 344 178 C300 224 262 262 236 300 C210 338 188 380 168 430 C156 462 140 500 126 540" fill="none" stroke="#B9D2DA" strokeWidth="4" />
      <path d="M60 40 C100 90 130 120 150 160 C170 200 178 250 170 300" fill="none" stroke="#B9D2DA" strokeWidth="3" />
      {/* Highways */}
      <g fill="none" strokeLinecap="round">
        <path d="M488 50 C440 108 400 150 360 192 C322 232 292 272 262 314 C234 354 210 396 188 444 C176 470 166 500 156 540" stroke="#FCFAF5" strokeWidth="6" />
        <path d="M30 120 C90 140 150 156 210 176 C260 192 300 214 340 236" stroke="#FCFAF5" strokeWidth="5" />
      </g>
      <text x="318" y="520" fill="#5B6880" style={{ fontFamily: "var(--font-sans)", fontSize: 11, fontWeight: 600, letterSpacing: "0.22em" }}>
        ATLANTIC OCEAN
      </text>
      <text x="40" y="520" fill="#5B6880" style={{ fontFamily: "var(--font-sans)", fontSize: 10, fontWeight: 600, letterSpacing: "0.18em" }}>
        HORRY &amp; GEORGETOWN COUNTIES
      </text>

      {/* Town labels */}
      {Object.values(PLACES).map((p) => (
        <g key={p.label}>
          <circle cx={p.x} cy={p.y} r="3" fill="#3D4F6B" />
          <text x={p.x - 9} y={p.y + 4} textAnchor={p.anchor ?? "end"} fill="#3D4F6B" style={{ fontFamily: "var(--font-sans)", fontSize: 12.5, fontWeight: 500 }}>
            {p.label}
          </text>
        </g>
      ))}

      {/* Account pins */}
      {pins.map((p, i) => (
        <g key={i} transform={`translate(${p.x + 10 + (i % 3) * 7} ${p.y - 4 - (i % 2) * 6})`}>
          <path d="M0 -18 C-7 -18 -11 -13 -11 -8 C-11 0 0 9 0 9 C0 9 11 0 11 -8 C11 -13 7 -18 0 -18 Z" fill={p.highlight ? "#2F6B45" : "#D9782D"} stroke="#FBF8F1" strokeWidth="1.5" />
          <circle cx="0" cy="-8.5" r="3.6" fill="#FBF8F1" />
        </g>
      ))}

      {/* The brewery */}
      {brewery && (
        <g transform="translate(330 246)">
          <circle r="24" fill="#13294B" opacity="0.12" />
          <circle r="13" fill="#13294B" stroke="#FBF8F1" strokeWidth="2.5" />
          <path d="M0 -6.5 L1.8 -2 L6.6 -2 L2.8 1 L4.2 5.8 L0 3 L-4.2 5.8 L-2.8 1 L-6.6 -2 L-1.8 -2 Z" fill="#FBF8F1" />
          <rect x="18" y="-14" width="132" height="28" rx="14" fill="#13294B" />
          <text x="84" y="5" textAnchor="middle" fill="#FBF8F1" style={{ fontFamily: "var(--font-sans)", fontSize: 12.5, fontWeight: 600 }}>
            The brewery &amp; garden
          </text>
        </g>
      )}
    </svg>
  );
}
