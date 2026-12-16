import type { Metadata } from "next";
import { Crest } from "@/components/brand/Crest";
import { Can } from "@/components/can/Can";
import { SixPack } from "@/components/can/SixPack";
import { ButtonLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/layout";
import { BEERS, CORE_BEERS, CURRENT_SEASONAL } from "@/data/beers";

export const metadata: Metadata = { title: "Style guide", robots: { index: false } };

const swatches = [
  ["Sand", "#F7F2E8", "Page background"],
  ["Dune", "#EFE7D6", "Alternate sections"],
  ["Driftwood", "#E2D6BE", "Borders, placeholders"],
  ["Shell", "#FCFAF5", "Cards"],
  ["Ocean navy", "#13294B", "Text, headers, buttons"],
  ["Harbor", "#3D4F6B", "Secondary text"],
  ["Slate", "#5B6880", "Captions"],
];
const accents = [
  ["Citrus · winter", "#D9782D"],
  ["Strawberry · spring", "#C4424E"],
  ["Watermelon · summer", "#3F7A52", "#E8909A"],
  ["Apple gold · fall", "#C49A2F"],
];

export default function StyleguidePage() {
  return (
    <section className="py-12 lg:py-16">
      <Container>
        <SectionHeading as="h1" eyebrow="Internal" title="Style guide" lead="Colors, type, the crest and the can label system. Everything on the site is built from these." />

        <h2 className="mt-16 text-[1.75rem]">Color</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {swatches.map(([name, hex, use]) => (
            <div key={name}>
              <div className="aspect-square rounded-xl border border-driftwood" style={{ background: hex }} />
              <p className="mt-2 font-semibold">{name}</p>
              <p className="font-mono text-xs text-slate">{hex}</p>
              <p className="text-xs text-harbor">{use}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {accents.map(([name, a, b]) => (
            <div key={name}>
              <div className="flex h-16 overflow-hidden rounded-xl">
                <div className="flex-1" style={{ background: a }} />
                {b && <div className="w-1/3" style={{ background: b }} />}
              </div>
              <p className="mt-2 text-sm font-semibold">{name}</p>
              <p className="font-mono text-xs text-slate">{[a, b].filter(Boolean).join(" + ")}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-[1.75rem]">Type</h2>
        <div className="mt-6 grid gap-8 rounded-[var(--radius-card)] border border-driftwood bg-shell p-6 sm:p-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-slate">Headlines · Young Serif</p>
            <p className="mt-3 font-serif text-[3rem] leading-none">Satsuma Wit</p>
            <p className="mt-3 font-serif text-[1.6rem]">A new fruit every three months</p>
          </div>
          <div>
            <p className="eyebrow text-slate">Body · Figtree</p>
            <p className="mt-3 text-lg">Fresh watermelon, a pinch of sea salt and a tart finish.</p>
            <p className="mt-2 text-harbor">Body copy sits at 16 to 17px with a 1.6 line height. Small capitals with wide tracking label styles and seasons.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <ButtonLink href="/shop">Primary button</ButtonLink>
              <ButtonLink href="/visit" variant="secondary">
                Secondary
              </ButtonLink>
            </div>
          </div>
        </div>

        <h2 className="mt-16 text-[1.75rem]">Crest</h2>
        <div className="mt-6 flex flex-wrap items-center gap-8 rounded-[var(--radius-card)] border border-driftwood bg-shell p-8">
          <Crest className="size-48" />
          <div className="rounded-[var(--radius-card)] bg-navy p-6">
            <Crest className="size-36" color="#FBF8F1" background="#13294B" />
          </div>
          <Crest variant="compact" className="size-16" />
          <Crest variant="compact" className="size-10" />
        </div>

        <h2 className="mt-16 text-[1.75rem]">Cans</h2>
        <p className="mt-2 max-w-[640px] text-harbor">Crest, name, style and ABV, color band with one drawing, and the farm. Same grid on every can.</p>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {BEERS.map((b) => (
            <div key={b.slug} className="text-center">
              <Can beer={b} className="mx-auto w-full max-w-[220px]" />
              <p className="mt-2 text-sm font-semibold">{b.name}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-[1.75rem]">Six-pack carriers</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-[22px] bg-dune p-8">
            <SixPack beers={[CURRENT_SEASONAL]} className="w-full" />
          </div>
          <div className="rounded-[22px] bg-dune p-8">
            <SixPack beers={[CURRENT_SEASONAL, ...CORE_BEERS, CURRENT_SEASONAL]} className="w-full" />
          </div>
        </div>
      </Container>
    </section>
  );
}
