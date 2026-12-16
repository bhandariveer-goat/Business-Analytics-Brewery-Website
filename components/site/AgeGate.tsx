"use client";

import { useEffect, useRef, useState } from "react";
import { Crest } from "@/components/brand/Crest";
import { ageStore } from "@/lib/age";
import { useHydrated } from "@/lib/store";
import { SITE } from "@/data/site";

/** 21+ gate on first visit. The answer is remembered in localStorage. */
export function AgeGate() {
  const hydrated = useHydrated();
  const { verified } = ageStore.useStore();
  const [declined, setDeclined] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const show = hydrated && !verified;

  useEffect(() => {
    if (!show) return;
    document.documentElement.dataset.modalOpen = "true";
    const root = dialogRef.current;
    root?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !root) return;
      const items = Array.from(root.querySelectorAll<HTMLElement>("button, a"));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!root.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      delete document.documentElement.dataset.modalOpen;
      document.removeEventListener("keydown", onKey);
    };
  }, [show, declined]);

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-navy/70 p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-title"
        aria-describedby="age-desc"
        className="w-full max-w-[440px] rounded-[18px] bg-sand px-6 py-8 text-center shadow-[0_24px_60px_-20px_rgb(11_26_48/0.5)] sm:px-10 sm:py-10"
      >
        <Crest className="mx-auto size-28" title="" />
        {!declined ? (
          <>
            <h2 id="age-title" className="mt-6 text-[1.85rem]">
              Are you 21 or older?
            </h2>
            <p id="age-desc" className="mt-3 text-harbor">
              This site sells beer, so we have to ask. We&apos;ll remember your answer on this device.
            </p>
            <div className="mt-7 grid gap-3">
              <button
                type="button"
                className="min-h-12 rounded-[var(--radius-btn)] bg-navy px-5 font-semibold text-shell hover:bg-navy-soft"
                onClick={() => ageStore.set({ verified: true, at: Date.now() })}
              >
                Yes, I&apos;m 21 or older
              </button>
              <button
                type="button"
                className="min-h-12 rounded-[var(--radius-btn)] border border-navy px-5 font-semibold text-navy hover:bg-dune"
                onClick={() => setDeclined(true)}
              >
                Not yet
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 id="age-title" className="mt-6 text-[1.85rem]">
              Thanks for being honest
            </h2>
            <p id="age-desc" className="mt-3 text-harbor">
              You&apos;ll need to be 21 to use this site. Kids and teens are welcome at the beer garden with an adult until {SITE.familyHoursEnd}, and the kitchen makes a good grilled cheese.
            </p>
            <button
              type="button"
              className="mt-7 min-h-12 w-full rounded-[var(--radius-btn)] border border-navy px-5 font-semibold text-navy hover:bg-dune"
              onClick={() => setDeclined(false)}
            >
              Go back
            </button>
          </>
        )}
      </div>
    </div>
  );
}
