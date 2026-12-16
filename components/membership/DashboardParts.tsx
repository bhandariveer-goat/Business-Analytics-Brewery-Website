"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { CheckIcon, CloseIcon } from "@/components/ui/icons";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-[var(--radius-card)] border border-driftwood bg-shell p-5 sm:p-7 ${className}`}>{children}</section>;
}

export function CardHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="eyebrow text-slate">{eyebrow}</p>
      <h3 className="mt-1.5 text-[1.6rem] sm:text-[1.9rem]">{title}</h3>
    </div>
  );
}

export function Saved({ text, onClose }: { text: string; onClose: () => void }) {
  return (
    <div role="status" className="flex items-start gap-3 rounded-xl border border-[#b9d6c2] bg-[#e9f3ec] px-4 py-3 text-success">
      <CheckIcon className="mt-0.5 size-5 shrink-0" />
      <p className="flex-1 font-medium">{text}</p>
      <button type="button" onClick={onClose} className="grid size-8 place-items-center rounded-md hover:bg-[#d6e9dc]" aria-label="Dismiss message">
        <CloseIcon className="size-4" />
      </button>
    </div>
  );
}

/** Cancel with a second, named confirmation step. */
export function ConfirmCancel({ what, detail, onConfirm }: { what: string; detail: string; onConfirm: () => void }) {
  const [asking, setAsking] = useState(false);
  if (!asking) {
    return (
      <div className="px-1">
        <button type="button" className="min-h-11 text-sm font-semibold text-harbor underline underline-offset-4 hover:text-error" onClick={() => setAsking(true)}>
          Cancel {what.toLowerCase()}
        </button>
      </div>
    );
  }
  return (
    <div role="alertdialog" aria-labelledby={`cancel-${what.replace(/\W+/g, "-")}`} className="rounded-[var(--radius-card)] border border-[#e3b9bd] bg-[#fbeeee] p-5 sm:p-6">
      <p id={`cancel-${what.replace(/\W+/g, "-")}`} className="font-semibold text-[#7a2530]">
        Cancel your {what}?
      </p>
      <p className="mt-1 text-sm text-[#7a2530]">{detail}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          className="min-h-12 rounded-[var(--radius-btn)] bg-error px-5 font-semibold text-shell hover:bg-[#8a2733]"
          onClick={() => {
            onConfirm();
            setAsking(false);
          }}
        >
          Yes, cancel my {what.split(" ").slice(-1)[0].toLowerCase()}
        </button>
        <Button variant="secondary" onClick={() => setAsking(false)} autoFocus>
          Keep it
        </Button>
      </div>
    </div>
  );
}
