import type { Illustration } from "@/data/beers";

/**
 * One small illustration per beer, drawn in a 40 x 40 box centered on (20, 20).
 * Flat shapes, two colors each, no outlines heavier than the type on the can.
 */

type IlloProps = { main: string; second: string; navy?: string; cream?: string };

const NAVY = "#13294B";
const CREAM = "#FBF8F1";

function Satsuma({ main, second }: IlloProps) {
  return (
    <g>
      <circle cx="20" cy="22.5" r="11" fill={main} />
      {/* Peel texture */}
      {[
        [15, 19],
        [23, 17.5],
        [26, 24],
        [17, 27],
        [21.5, 29],
        [13.5, 23.5],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="0.6" fill="#000" opacity="0.12" />
      ))}
      <path d="M13.5 18.5 C15 15.5 17.5 14 20.5 13.6" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <path d="M20 12 L20 9.5" stroke={NAVY} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M20.5 10.5 C23 6.5 28 5.8 31 7.2 C29 11 24.5 12.2 20.5 10.5 Z" fill={second} />
      <path d="M21.5 10.2 L29 7.6" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.6" />
    </g>
  );
}

function Strawberry({ main, second }: IlloProps) {
  const seeds = [
    [15.5, 19.5],
    [20, 18.5],
    [24.5, 19.5],
    [17, 23.5],
    [22, 23.5],
    [19.5, 27.5],
    [14.2, 23],
    [25.6, 23],
  ];
  return (
    <g>
      <path d="M20 33.5 C13 29 9.5 22.5 11 17.6 C12.2 13.8 16 13 20 14.2 C24 13 27.8 13.8 29 17.6 C30.5 22.5 27 29 20 33.5 Z" fill={main} />
      {seeds.map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="0.6" ry="0.95" fill={CREAM} opacity="0.9" />
      ))}
      <path
        d="M20 15.2 L16.2 11.2 L19.2 12.8 L20 8.6 L20.8 12.8 L23.8 11.2 Z M20 15.2 L13 14.3 L17.6 13.6 Z M20 15.2 L27 14.3 L22.4 13.6 Z"
        fill={second}
      />
      <path d="M20 9.2 C20.3 7.6 21 6.6 22.2 6" stroke={second} strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Watermelon({ main, second }: IlloProps) {
  // A slice: flat top, round bottom. Green rind, thin pale line, pink flesh.
  return (
    <g>
      <path d="M5 15 A15 15 0 0 0 35 15 Z" fill={second} />
      <path d="M7.2 15 A12.8 12.8 0 0 0 32.8 15 Z" fill={CREAM} />
      <path d="M8.6 15 A11.4 11.4 0 0 0 31.4 15 Z" fill={main} />
      {[
        [14, 19],
        [20, 21.5],
        [26, 19],
        [17, 24],
        [23, 24],
      ].map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x} ${y - 1.4} C${x + 0.9} ${y - 0.2} ${x + 0.7} ${y + 1} ${x} ${y + 1.2} C${x - 0.7} ${y + 1} ${x - 0.9} ${y - 0.2} ${x} ${y - 1.4} Z`} fill={NAVY} />
      ))}
    </g>
  );
}

function Apple({ main, second }: IlloProps) {
  return (
    <g>
      <path
        d="M20 15.5 C17.5 13.2 11 12.8 10 19.5 C9.2 25 12.5 32.5 16.5 32.5 C18 32.5 18.8 31.6 20 31.6 C21.2 31.6 22 32.5 23.5 32.5 C27.5 32.5 30.8 25 30 19.5 C29 12.8 22.5 13.2 20 15.5 Z"
        fill={main}
      />
      <path d="M13.2 20 C13.4 17.8 14.6 16.6 16.2 16.2" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M20 15.8 C20 12.8 20.6 10.6 22 9" stroke={NAVY} strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <path d="M21.2 11.6 C23.5 8.2 28 8 30 9.6 C27.8 12.8 24 13.4 21.2 11.6 Z" fill={second} />
    </g>
  );
}

function Wave({ main, second }: IlloProps) {
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path
        d="M6 25 C9 25 10.5 18 15.5 15.2 C20 12.8 25.5 14 27.5 17.8 C29.2 21 27 24 24.4 23.4 C22.4 23 22.2 20.6 24 19.8"
        stroke={main}
        strokeWidth="2.3"
      />
      <path d="M6 29.5 q3.5 -2.6 7 0 t7 0 t7 0 t7 0" stroke={second} strokeWidth="1.6" />
      <path d="M9.5 33.8 q3.5 -2.4 7 0 t7 0 t7 0" stroke={second} strokeWidth="1.4" opacity="0.7" />
    </g>
  );
}

function SeaOats({ main, second }: IlloProps) {
  const stalk = (x: number, lean: number, h: number) => {
    const tipX = x + lean;
    const tipY = 31 - h;
    const seeds = [0.22, 0.38, 0.54, 0.7];
    return (
      <g key={x}>
        <path d={`M${x} 31 Q${x + lean * 0.2} ${31 - h * 0.6} ${tipX} ${tipY}`} stroke={second} strokeWidth="1" fill="none" strokeLinecap="round" />
        {seeds.map((t, i) => {
          const px = x + lean * t * t;
          const py = 31 - h * t - h * 0.12;
          const side = i % 2 === 0 ? -1 : 1;
          return (
            <ellipse
              key={t}
              cx={px + side * 1.7}
              cy={py}
              rx="1.25"
              ry="2.5"
              transform={`rotate(${side * 28} ${px + side * 1.7} ${py})`}
              fill={main}
            />
          );
        })}
      </g>
    );
  };
  return (
    <g>
      {stalk(15, -3, 22)}
      {stalk(20.5, 1.5, 25)}
      {stalk(26, 4, 20)}
      <path d="M6 32.5 C12 29.6 17 29.4 21 31 C25 32.6 29 32.2 34 30.6" stroke={second} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Sunset({ main, second }: IlloProps) {
  return (
    <g>
      <path d="M9 24 A11 11 0 0 1 31 24 Z" fill={main} />
      {[-60, -30, 0, 30, 60].map((a) => (
        <line
          key={a}
          x1="20"
          y1="9.8"
          x2="20"
          y2="7"
          stroke={main}
          strokeWidth="1.5"
          strokeLinecap="round"
          transform={`rotate(${a} 20 24)`}
        />
      ))}
      <line x1="6" y1="24" x2="34" y2="24" stroke={second} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="10" y1="28" x2="30" y2="28" stroke={second} strokeWidth="1.4" strokeLinecap="round" />
      <line x1="14.5" y1="31.8" x2="25.5" y2="31.8" stroke={second} strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}

function Sun({ main, second }: IlloProps) {
  return (
    <g>
      <circle cx="20" cy="20" r="7.4" fill={main} />
      {Array.from({ length: 12 }, (_, i) => i * 30).map((a) => (
        <line
          key={a}
          x1="20"
          y1="8.2"
          x2="20"
          y2={a % 60 === 0 ? 4.6 : 6.2}
          stroke={second}
          strokeWidth="1.4"
          strokeLinecap="round"
          transform={`rotate(${a} 20 20)`}
        />
      ))}
    </g>
  );
}

const MAP: Record<Illustration, (p: IlloProps) => React.ReactElement> = {
  satsuma: Satsuma,
  strawberry: Strawberry,
  watermelon: Watermelon,
  apple: Apple,
  wave: Wave,
  seaOats: SeaOats,
  sunset: Sunset,
  sun: Sun,
};

export function BeerIllustration({ kind, main, second }: { kind: Illustration; main: string; second: string }) {
  const Comp = MAP[kind];
  return <Comp main={main} second={second} />;
}
