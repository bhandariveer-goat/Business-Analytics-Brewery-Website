import { SHIPPABLE_STATES, stateName } from "@/data/shipping";

/** Required note on shop and membership pages. */
export function LegalNote({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl border border-driftwood bg-shell px-5 py-4 text-sm leading-relaxed text-harbor ${className}`}>
      <p className="font-semibold text-navy">About buying beer from us</p>
      <p className="mt-1">
        Alcohol sales follow South Carolina law. You must be 21 or older to buy, and we check ID at pickup and on every delivery. Six-packs can ship to homes in{" "}
        {SHIPPABLE_STATES.length} states ({SHIPPABLE_STATES.map(stateName).join(", ")}) with a signature from an adult 21 or older. Kegs and barrels are pickup or local delivery only.
      </p>
    </div>
  );
}
