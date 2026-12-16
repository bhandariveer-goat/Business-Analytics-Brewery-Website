"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Can } from "@/components/can/Can";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";
import { BEERS, CURRENT_SEASON, CURRENT_SEASONAL, SEASONS, SEASON_ORDER, isAvailable, type Beer } from "@/data/beers";
import { PRICES } from "@/data/pricing";
import { money } from "@/lib/format";

const INTERVAL = 5200;

/** The current seasonal first, then year-round beers, then the seasons still to come. */
const LINEUP: Beer[] = [
  CURRENT_SEASONAL,
  ...BEERS.filter((b) => b.category === "core"),
  ...[1, 2, 3]
    .map((i) => SEASON_ORDER[(SEASON_ORDER.indexOf(CURRENT_SEASON) + i) % 4])
    .map((s) => BEERS.find((b) => b.season === s)!),
];

function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const prefersCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function FlavorShowcase() {
  const calm = useSyncExternalStore(subscribeMotion, prefersCalm, () => false);
  const [index, setIndex] = useState(0);
  // "auto" plays unless the visitor asked their device for less motion; the button switches to an explicit choice.
  const [mode, setMode] = useState<"auto" | "playing" | "paused">("auto");
  const [hovering, setHovering] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const playing = mode === "playing" || (mode === "auto" && !calm);
  const running = playing && !hovering;
  const n = LINEUP.length;
  const beer = LINEUP[index];

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % n), INTERVAL);
    return () => window.clearTimeout(t);
  }, [running, index, n]);

  const go = (i: number) => setIndex(((i % n) + n) % n);
  const available = isAvailable(beer);
  const words = beer.name.split(" ");

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Our beers"
      className="relative isolate overflow-hidden bg-navy"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) setHovering(false);
      }}
      style={{ ["--accent" as string]: beer.colors.band }}
    >
      {/* Photo */}
      <Image
        src="/images/hero-beach.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[70%_60%]"
      />
      {/* Sand-colored scrim so the text reads over the sky */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(247_242_232/0.97)_0%,rgb(247_242_232/0.9)_34%,rgb(247_242_232/0.25)_62%,rgb(247_242_232/0)_80%)] max-lg:bg-[linear-gradient(180deg,rgb(247_242_232/0.97)_0%,rgb(247_242_232/0.92)_46%,rgb(247_242_232/0.1)_70%)]" />

      <div className="mx-auto grid min-h-[min(88vh,860px)] max-w-[1280px] grid-cols-[minmax(0,1fr)] grid-rows-[auto_1fr_auto] px-5 pb-5 pt-7 sm:px-8 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:grid-rows-[1fr_auto] lg:pt-14">
        {/* Words */}
        <div className="relative z-10 flex flex-col justify-center lg:pr-6">
          <p className="eyebrow text-slate max-sm:hidden">Est. 2026 · Myrtle Beach, South Carolina</p>

          <div key={beer.slug} className="sm:mt-5" aria-live={running ? "off" : "polite"}>
            <p className="showcase-rise eyebrow inline-flex items-center gap-2 rounded-full bg-shell/85 px-3 py-1.5" style={{ color: beer.colors.ink }}>
              <span className="size-2 rounded-full" style={{ background: beer.colors.band }} aria-hidden="true" />
              {beer.category === "core" ? "Year-round" : `${SEASONS[beer.season!].label} seasonal`}
              {beer.category === "seasonal" && (available ? " · On tap now" : ` · Back in ${beer.availability.split(" to ")[0]}`)}
            </p>
            <h1 className="mt-4 text-[2.35rem] leading-[1.04] sm:text-[3.5rem] lg:text-[4.2rem]">
              {words.map((w, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                    <span className="showcase-word inline-block" style={{ animationDelay: `${80 + i * 70}ms` }}>
                      {w}
                    </span>
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className="showcase-rise mt-3 text-lg font-medium text-harbor" style={{ animationDelay: "180ms" }}>
              {beer.style} · {beer.abv.toFixed(1)}% ABV
            </p>
            <p className="showcase-rise mt-4 max-w-[30ch] font-serif text-[1.35rem] leading-snug sm:text-[1.5rem]" style={{ animationDelay: "240ms" }}>
              {beer.tagline}
            </p>
            <p className="showcase-rise mt-3 text-[0.95rem] text-slate max-sm:hidden" style={{ animationDelay: "300ms" }}>
              Grown at {beer.farm.name}, {beer.farm.location.replace(", South Carolina", ", SC")}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/shop" className="inline-flex min-h-13 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-btn)] bg-navy px-7 font-semibold text-shell transition-colors hover:bg-navy-soft max-sm:flex-1">
              Shop Beer
            </Link>
            <Link href="/visit" className="inline-flex min-h-13 items-center justify-center whitespace-nowrap rounded-[var(--radius-btn)] border border-navy bg-shell/70 px-7 font-semibold text-navy transition-colors hover:bg-navy hover:text-shell max-sm:flex-1">
              Visit the Garden
            </Link>
            <Link href={`/beers/${beer.slug}`} className="inline-flex min-h-11 items-center gap-1.5 px-1 font-semibold text-navy underline decoration-driftwood decoration-2 underline-offset-4 hover:decoration-navy max-sm:w-full">
              {available ? `${beer.canName.join(" ")}, ${money(PRICES.sixPack)} a six-pack` : `About ${beer.canName.join(" ")}`}
            </Link>
          </div>
        </div>

        {/* Can stage */}
        <div className="relative min-h-[340px] sm:min-h-[460px] lg:min-h-0" aria-hidden="true">
          {/* Accent glow behind the lead can */}
          <div className="showcase-glow absolute left-1/2 top-1/2 aspect-square w-[62%] max-w-[480px] -translate-x-1/2 -translate-y-[46%] rounded-full" />
          {LINEUP.map((b, i) => {
            let offset = i - index;
            if (offset > n / 2) offset -= n;
            if (offset < -n / 2) offset += n;
            const abs = Math.abs(offset);
            const visible = abs <= 2;
            const x = Math.sign(offset) * (abs === 0 ? 0 : abs === 1 ? 64 : 112);
            const scale = offset === 0 ? 1 : abs === 1 ? 0.7 : 0.54;
            const y = offset === 0 ? 0 : abs === 1 ? 7 : 12;
            return (
              <div
                key={b.slug}
                className="showcase-can absolute bottom-[4%] left-1/2 w-[42%] max-w-[290px] sm:w-[34%] lg:w-[40%]"
                style={{
                  transform: `translateX(calc(-50% + ${x}%)) translateY(${y}%) scale(${scale})`,
                  transformOrigin: "50% 100%",
                  opacity: visible ? (abs === 0 ? 1 : abs === 1 ? 0.92 : 0.55) : 0,
                  zIndex: 10 - abs,
                  filter: abs === 0 ? "none" : `saturate(${abs === 1 ? 0.9 : 0.75}) brightness(${abs === 1 ? 0.97 : 0.92})`,
                }}
              >
                <Can beer={b} labelled={false} cold={offset === 0} className="h-auto w-full" />
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="relative z-10 lg:col-span-2">
          <div className="flex items-center gap-3 rounded-2xl bg-shell/92 p-2 shadow-[0_10px_30px_-18px_rgb(11_26_48/0.5)] ring-1 ring-driftwood/70">
            <button type="button" onClick={() => go(index - 1)} className="grid size-11 shrink-0 place-items-center rounded-xl text-navy hover:bg-dune" aria-label="Previous beer">
              <ArrowLeft className="size-5" />
            </button>
            <div role="tablist" aria-label="Choose a beer" className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
              {LINEUP.map((b, i) => {
                const active = i === index;
                return (
                  <button
                    key={b.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`${b.name}, ${i + 1} of ${n}`}
                    onClick={() => go(i)}
                    className={`group relative min-h-11 min-w-[44px] shrink-0 overflow-hidden rounded-xl px-3 text-left transition-colors ${active ? "bg-dune" : "hover:bg-dune/70"}`}
                  >
                    <span className="flex items-center gap-2 text-sm font-semibold text-navy">
                      <span className="size-2.5 shrink-0 rounded-full" style={{ background: b.colors.band }} aria-hidden="true" />
                      <span className={active ? "" : "max-md:sr-only"}>{b.canName.join(" ")}</span>
                    </span>
                    <span className="absolute inset-x-2 bottom-1 h-[3px] overflow-hidden rounded-full bg-driftwood/60" aria-hidden="true">
                      {active && (
                        <span
                          key={`${index}-${running}`}
                          className="showcase-progress block h-full rounded-full"
                          style={{
                            background: b.colors.band,
                            animationDuration: `${INTERVAL}ms`,
                            animationPlayState: running ? "running" : "paused",
                          }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={() => go(index + 1)} className="grid size-11 shrink-0 place-items-center rounded-xl text-navy hover:bg-dune" aria-label="Next beer">
              <ArrowRight className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => setMode(playing ? "paused" : "playing")}
              className="grid size-11 shrink-0 place-items-center rounded-xl text-navy hover:bg-dune"
              aria-label={playing ? "Pause the beer slideshow" : "Play the beer slideshow"}
            >
              {!playing ? (
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l10.5-6.5z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                  <rect x="6.5" y="5.5" width="4" height="13" rx="1" />
                  <rect x="13.5" y="5.5" width="4" height="13" rx="1" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
