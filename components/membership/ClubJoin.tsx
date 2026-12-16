"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AddressFields, validateAddress, type AddressErrors } from "@/components/checkout/AddressFields";
import { SixPack } from "@/components/can/SixPack";
import { CanPicker, cansList, fillRemaining } from "@/components/shop/CanPicker";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, RadioCard, TextField } from "@/components/ui/Field";
import { BoxIcon, IdIcon, StoreIcon, TruckIcon } from "@/components/ui/icons";
import { AVAILABLE_BEERS, CURRENT_SEASONAL, getBeer } from "@/data/beers";
import { CLUB_FREQUENCIES, CLUB_TIERS, clubQuote, curatedMix, type ClubFrequency, type ClubPacks } from "@/data/memberships";
import { CLUB_PACK_PRICE, PRICES, SHIPPING_RATES } from "@/data/pricing";
import { LOCAL_DELIVERY_RADIUS_MILES, canShipTo, inLocalDeliveryArea, stateName } from "@/data/shipping";
import { SITE } from "@/data/site";
import type { DeliveryMethod } from "@/lib/cart";
import { ageOn, firstClubShipDate, formatDate, toISODate } from "@/lib/dates";
import { money } from "@/lib/format";
import { membershipStore, useMembership } from "@/lib/membership";
import { uid, useHydrated } from "@/lib/store";
import { emptyAddress, type Address } from "@/lib/types";

const STEPS = ["Plan", "Your cans", "Delivery", "Review"];

export function ClubJoin() {
  const hydrated = useHydrated();
  const router = useRouter();
  const { club } = useMembership();
  const [step, setStep] = useState(0);
  const [packs, setPacks] = useState<ClubPacks>(2);
  const [frequency, setFrequency] = useState<ClubFrequency>("monthly");
  const [custom, setCustom] = useState(false);
  const [mix, setMix] = useState<Record<string, number>>(curatedMix(2));
  const [method, setMethod] = useState<DeliveryMethod>("ship");
  const [address, setAddress] = useState<Address>(emptyAddress);
  const [contact, setContact] = useState({ name: "", email: "" });
  const [dob, setDob] = useState("");
  const [ageOk, setAgeOk] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  if (!hydrated) return <div className="h-96" aria-hidden="true" />;

  if (club && club.status === "active") {
    return (
      <div className="rounded-[var(--radius-card)] border border-driftwood bg-shell px-6 py-12 text-center">
        <h2 className="text-[1.7rem]">You&apos;re already in the club</h2>
        <p className="mt-2 text-harbor">Change your plan, cans or delivery from My Membership.</p>
        <ButtonLink href="/account" className="mt-6">
          Go to My Membership
        </ButtonLink>
      </div>
    );
  }

  const total = packs * 6;
  const picked = Object.values(mix).reduce((a, b) => a + b, 0);
  const quote = clubQuote(packs, method);
  const freq = CLUB_FREQUENCIES.find((f) => f.id === frequency)!;
  const firstShip = firstClubShipDate();
  const blockedState = method === "ship" && address.state && !canShipTo(address.state) ? address.state : null;

  function choosePacks(p: ClubPacks) {
    setPacks(p);
    setMix(curatedMix(p));
    setCustom(false);
  }

  function validateStep(s: number) {
    const e: Record<string, string> = {};
    if (s === 1 && custom && picked !== total) e["mix"] = `Pick ${total - picked > 0 ? `${total - picked} more` : `${picked - total} fewer`} cans to make ${packs} full six-packs.`;
    if (s === 2) {
      if (!contact.name.trim()) e["cj-name"] = "Add your name.";
      if (!/^\S+@\S+\.\S+$/.test(contact.email)) e["cj-email"] = "Add an email, like you@example.com.";
      if (method !== "pickup") {
        const a: AddressErrors = validateAddress(address);
        for (const [k, v] of Object.entries(a)) e[`cja-${k}`] = v!;
        if (method === "ship" && address.state && !canShipTo(address.state)) e["cja-state"] = `We can't ship to ${stateName(address.state)}. Choose pickup or local delivery.`;
        if (method === "local" && !e["cja-zip"] && !inLocalDeliveryArea(address.zip)) e["cja-zip"] = `That ZIP is outside our local delivery area (about ${LOCAL_DELIVERY_RADIUS_MILES} miles).`;
      }
      if (!dob) e["cj-dob"] = "Add your date of birth.";
      else if (!(ageOn(dob) >= 21)) e["cj-dob"] = "Members have to be 21 or older.";
    }
    if (s === 3 && !ageOk) e["cj-age"] = "Please confirm you're 21 or older.";
    return e;
  }

  function next() {
    const e = validateStep(step);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    if (step < 3) {
      setStep(step + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    membershipStore.set((s) => ({
      ...s,
      club: {
        id: uid("club-"),
        status: "active",
        joinedAt: new Date().toISOString(),
        name: contact.name,
        email: contact.email,
        packs,
        frequency,
        mix: custom ? mix : null,
        delivery: method,
        address,
        dob,
        nextShipment: firstShip.toISOString(),
        skipped: [],
      },
    }));
    router.push("/account");
  }

  const addrErrors: AddressErrors = Object.fromEntries(
    Object.entries(errors)
      .filter(([k]) => k.startsWith("cja-"))
      .map(([k, v]) => [k.slice(4), v]),
  );
  const shownMix = custom ? mix : curatedMix(packs);
  const firstSix = cansList(AVAILABLE_BEERS, shownMix).slice(0, 6);

  return (
    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
      <div>
        <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Sign-up steps">
          {STEPS.map((s, i) => (
            <li key={s} aria-current={i === step ? "step" : undefined}>
              <div className={`h-1.5 rounded-full ${i <= step ? "bg-navy" : "bg-driftwood"}`} />
              <p className={`mt-2 text-xs font-semibold sm:text-sm ${i === step ? "text-navy" : "text-slate"}`}>
                <span className="sr-only">Step {i + 1}: </span>
                {s}
              </p>
            </li>
          ))}
        </ol>

        <h2 ref={headingRef} tabIndex={-1} className="text-[1.8rem] outline-none sm:text-[2.2rem]">
          {["Pick your plan", "Choose your cans", "Where should it go?", "Check it over"][step]}
        </h2>

        {step === 0 && (
          <div className="mt-6 space-y-8">
            <fieldset>
              <legend className="mb-3 font-semibold">Six-packs per box</legend>
              <div className="grid gap-3">
                {CLUB_TIERS.map((t) => {
                  const q = clubQuote(t.packs, "ship");
                  return (
                    <RadioCard
                      key={t.packs}
                      name="packs"
                      value={String(t.packs)}
                      checked={packs === t.packs}
                      onChange={() => choosePacks(t.packs)}
                      title={t.name}
                      aside={money(q.memberSubtotal)}
                      description={
                        <>
                          {t.blurb} <span className="font-semibold text-success">Save {money(q.savingsPerShipment)} a box</span> vs one-time, shipped.
                        </>
                      }
                    />
                  );
                })}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-3 font-semibold">How often</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {CLUB_FREQUENCIES.map((f) => (
                  <RadioCard key={f.id} name="frequency" value={f.id} checked={frequency === f.id} onChange={() => setFrequency(f.id)} title={f.label} description={`${f.perYear} boxes a year. Skip any of them.`} />
                ))}
              </div>
            </fieldset>
          </div>
        )}

        {step === 1 && (
          <div className="mt-6 space-y-6">
            <fieldset>
              <legend className="sr-only">Mix</legend>
              <div className="grid gap-3">
                <RadioCard
                  name="mixmode"
                  value="curated"
                  checked={!custom}
                  onChange={() => { setCustom(false); setErrors({}); }}
                  title="Brewers' pick"
                  description={`About a third ${CURRENT_SEASONAL.canName.join(" ")}, the rest split across our year-round beers. Changes with the seasons.`}
                />
                <RadioCard name="mixmode" value="custom" checked={custom} onChange={() => setCustom(true)} title="I'll choose" description={`Pick all ${total} cans yourself. You can change it before every box.`} />
              </div>
            </fieldset>
            {!custom ? (
              <ul className="divide-y divide-driftwood rounded-[var(--radius-card)] border border-driftwood bg-shell">
                {Object.entries(curatedMix(packs)).map(([slug, n]) => (
                  <li key={slug} className="flex justify-between px-4 py-3">
                    <span>{getBeer(slug)!.name}</span>
                    <span className="font-semibold tabular-nums">{n} cans</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div id="mix" tabIndex={-1} className="outline-none">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold" aria-live="polite">
                    {picked} of {total} cans picked
                  </p>
                  <div className="flex gap-4 text-sm font-semibold">
                    <button type="button" className="min-h-10 underline underline-offset-4 disabled:opacity-40" disabled={picked >= total} onClick={() => setMix(fillRemaining(AVAILABLE_BEERS, mix, total))}>
                      Fill the rest for me
                    </button>
                    <button type="button" className="min-h-10 underline underline-offset-4 disabled:opacity-40" disabled={picked === 0} onClick={() => setMix({})}>
                      Clear
                    </button>
                  </div>
                </div>
                <CanPicker beers={AVAILABLE_BEERS} value={mix} onChange={(m) => { setMix(m); setErrors({}); }} total={total} idPrefix="club" />
                {errors["mix"] && <p className="mt-2 text-sm font-medium text-error">{errors["mix"]}</p>}
              </div>
            )}
          </div>
        )}

        {step === 2 && (
          <div className="mt-6 space-y-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField id="cj-name" label="Your name" autoComplete="name" value={contact.name} error={errors["cj-name"]} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
              <TextField id="cj-email" type="email" label="Email" autoComplete="email" value={contact.email} error={errors["cj-email"]} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
            </div>
            <fieldset>
              <legend className="mb-3 font-semibold">Delivery for each box</legend>
              <div className="grid gap-3">
                <RadioCard name="cj-method" value="ship" checked={method === "ship"} onChange={() => setMethod("ship")} icon={<BoxIcon className="size-5" />} title="Ship to my home" aside={packs >= SHIPPING_RATES.clubFreeShippingMinPacks ? "Free" : money(SHIPPING_RATES.flatRatePerSixPack)} description="Adult 21+ signature required." />
                <RadioCard name="cj-method" value="local" checked={method === "local"} onChange={() => setMethod("local")} icon={<TruckIcon className="size-5" />} title="Local delivery" aside={packs >= SHIPPING_RATES.clubFreeShippingMinPacks ? "Free" : money(SHIPPING_RATES.localDeliveryFee)} description={`Within about ${LOCAL_DELIVERY_RADIUS_MILES} miles of Myrtle Beach.`} />
                <RadioCard name="cj-method" value="pickup" checked={method === "pickup"} onChange={() => setMethod("pickup")} icon={<StoreIcon className="size-5" />} title="Pick up at the garden" aside="Free" description="Your free pint is waiting when you do." />
              </div>
              <p className="mt-2 text-sm text-slate">You can switch between shipping and pickup for any box from My Membership.</p>
            </fieldset>
            {method !== "pickup" && (
              <div>
                <AddressFields prefix="cja" value={address} errors={addrErrors} onChange={(a) => { setAddress(a); setErrors({}); }} />
                {blockedState && (
                  <div role="status" className="mt-5 rounded-xl border border-[#e5c9a6] bg-[#fbf1e3] p-5 text-[#6b3f17]">
                    <p className="font-semibold">We can&apos;t ship to {stateName(blockedState)} yet.</p>
                    <p className="mt-1 text-sm">Alcohol shipping rules are set state by state. You can still join and pick up each box at the garden.</p>
                    <Button size="sm" className="mt-4" onClick={() => { setMethod("pickup"); setErrors({}); }}>
                      Switch to pickup
                    </Button>
                  </div>
                )}
              </div>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField id="cj-dob" type="date" label="Date of birth" max={toISODate(new Date())} value={dob} error={errors["cj-dob"]} hint="Members must be 21 or older." onChange={(e) => setDob(e.target.value)} />
            </div>
            {method !== "pickup" && (
              <div className="flex gap-4 rounded-xl border-2 border-navy bg-shell p-5">
                <IdIcon className="size-7 shrink-0" />
                <p className="text-sm text-harbor">
                  <span className="font-semibold text-navy">Every box needs an adult 21 or older to sign for it. </span>
                  The carrier or our driver checks ID and won&apos;t leave it at the door.
                </p>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="mt-6 space-y-6">
            <dl className="divide-y divide-driftwood rounded-[var(--radius-card)] border border-driftwood bg-shell">
              {[
                ["Plan", `${CLUB_TIERS.find((t) => t.packs === packs)!.name}, ${freq.label.toLowerCase()}`, 0],
                ["Cans", custom ? "Your own mix" : "Brewers' pick", 1],
                ["Delivery", method === "ship" ? `Ship to ${address.line1}, ${address.city}, ${address.state}` : method === "local" ? `Local delivery to ${address.line1}, ${address.city}` : "Pickup at the garden", 2],
                ["First box", formatDate(firstShip), null],
              ].map(([k, v, s]) => (
                <div key={k as string} className="flex items-start justify-between gap-4 px-5 py-4">
                  <div>
                    <dt className="text-sm text-slate">{k}</dt>
                    <dd className="mt-0.5 font-semibold">{v}</dd>
                  </div>
                  {s !== null && (
                    <button type="button" className="min-h-10 text-sm font-semibold underline underline-offset-4" onClick={() => setStep(s as number)}>
                      Edit<span className="sr-only"> {k}</span>
                    </button>
                  )}
                </div>
              ))}
            </dl>
            <div className="rounded-xl border border-driftwood bg-dune p-5 text-sm text-harbor">
              <p className="font-semibold text-navy">Demo sign-up, nothing is charged</p>
              <p className="mt-1">Your membership is saved in this browser so you can try the My Membership dashboard.</p>
            </div>
            <div>
              <Checkbox id="cj-age" checked={ageOk} onChange={(v) => { setAgeOk(v); setErrors({}); }} label="I'm 21 or older and agree to the club terms." hint="Skip or cancel any time. No minimum number of boxes." />
              {errors["cj-age"] && <p className="mt-1.5 pl-8 text-sm font-medium text-error">{errors["cj-age"]}</p>}
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-driftwood pt-6 sm:flex-row sm:justify-between">
          {step > 0 ? (
            <Button variant="secondary" onClick={() => { setStep(step - 1); setErrors({}); }}>
              Back
            </Button>
          ) : (
            <Link href="/memberships" className="inline-flex min-h-12 items-center justify-center font-semibold underline underline-offset-4">
              Compare plans
            </Link>
          )}
          <Button size="lg" onClick={next}>
            {step === 3 ? "Join the club (demo)" : `Continue to ${STEPS[step + 1].toLowerCase()}`}
          </Button>
        </div>
      </div>

      <aside aria-label="Your box" className="h-fit rounded-[var(--radius-card)] border border-driftwood bg-shell p-6 lg:sticky lg:top-28">
        <div className="rounded-xl bg-dune px-[8%] pb-[4%] pt-[6%]">
          <SixPack beers={firstSix.length === 6 ? firstSix : [...firstSix, ...Array(6 - firstSix.length).fill(null)]} title="Club Box" className="w-full" />
        </div>
        <p className="mt-5 font-semibold">
          {CLUB_TIERS.find((t) => t.packs === packs)!.name}, {freq.label.toLowerCase()}
        </p>
        <dl className="mt-4 space-y-2 text-[0.95rem]">
          <div className="flex justify-between">
            <dt className="text-harbor">
              {packs} × {money(CLUB_PACK_PRICE)}
            </dt>
            <dd className="tabular-nums">{money(quote.memberSubtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-harbor">{method === "pickup" ? "Pickup" : method === "local" ? "Local delivery" : "Shipping"}</dt>
            <dd className="tabular-nums">{quote.memberShipping ? money(quote.memberShipping) : "Free"}</dd>
          </div>
          <div className="flex justify-between border-t border-driftwood pt-2 font-semibold">
            <dt>Per box</dt>
            <dd className="tabular-nums">{money(quote.memberSubtotal + quote.memberShipping)}</dd>
          </div>
        </dl>
        <p className="mt-4 rounded-lg bg-[#e3efe6] px-4 py-3 text-sm text-success">
          You save <span className="font-semibold">{money(quote.savingsPerShipment)}</span> a box compared with {money(PRICES.sixPack)} six-packs{method === "pickup" ? "" : " plus delivery"}. That&apos;s{" "}
          <span className="font-semibold">{money(quote.savingsPerShipment * freq.perYear)}</span> a year.
        </p>
        <p className="mt-4 text-sm text-slate">Plus one free pint a month at the garden. Questions? Call {SITE.phone}.</p>
      </aside>
    </div>
  );
}
