"use client";

import { MinusIcon, PlusIcon } from "./icons";

/** Quantity stepper with real buttons and a live value. */
export function Stepper({
  value,
  onChange,
  min = 0,
  max = 99,
  label,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  /** Used in the button labels, e.g. "Low Tide cans". */
  label: string;
  size?: "sm" | "md";
}) {
  const btn =
    size === "sm"
      ? "grid size-9 place-items-center rounded-lg text-navy hover:bg-dune disabled:opacity-35 disabled:hover:bg-transparent"
      : "grid size-11 place-items-center rounded-lg text-navy hover:bg-dune disabled:opacity-35 disabled:hover:bg-transparent";
  return (
    <div className="inline-flex items-center rounded-xl border border-driftwood bg-shell" role="group" aria-label={`Quantity, ${label}`}>
      <button type="button" className={btn} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={`One fewer, ${label}`}>
        <MinusIcon className="size-4" />
      </button>
      <span className={`${size === "sm" ? "w-7" : "w-9"} text-center font-semibold tabular-nums`} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`One more, ${label}`}>
        <PlusIcon className="size-4" />
      </button>
    </div>
  );
}
