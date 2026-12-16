"use client";

import { useEffect, useRef, useState } from "react";
import { AddressFields, validateAddress, type AddressErrors } from "@/components/checkout/AddressFields";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, RadioCard, SelectField, TextArea, TextField } from "@/components/ui/Field";
import { CheckIcon } from "@/components/ui/icons";
import { CURRENT_SEASONAL, getBeer } from "@/data/beers";
import { TRADE_BUSINESS_TYPES, TRADE_SCHEDULES, type TradeSchedule } from "@/data/memberships";
import { KEGS } from "@/data/pricing";
import { SITE } from "@/data/site";
import { cutoffFor, firstTradeDelivery, mergeLines, tradeQuote } from "@/lib/trade";
import { formatDate } from "@/lib/dates";
import { membershipStore, useMembership, type TradeLine } from "@/lib/membership";
import { uid, useHydrated } from "@/lib/store";
import { emptyAddress, type Address } from "@/lib/types";
import { TradeLinesEditor, TradeQuoteBox } from "./TradeLinesEditor";

const STEPS = ["Business", "Contact", "Standing order", "Review"];
const ESTIMATES = ["1 to 3 kegs a month", "4 to 9 kegs a month", "10 to 20 kegs a month", "More than 20 kegs a month", "Not sure yet"];

export function TradeApplication() {
  const hydrated = useHydrated();
  const { trade } = useMembership();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [biz, setBiz] = useState({ name: "", type: "", license: "" });
  const [address, setAddress] = useState<Address>({ ...emptyAddress, state: "SC" });
  const [contact, setContact] = useState({ name: "", role: "", email: "", phone: "" });
  const [estimate, setEstimate] = useState("");
  const [schedule, setSchedule] = useState<TradeSchedule>("biweekly");
  const [lines, setLines] = useState<TradeLine[]>([
    { id: "tl-a", size: "half", beer: "low-tide", qty: 2 },
    { id: "tl-b", size: "sixth", beer: CURRENT_SEASONAL.slug, qty: 1 },
  ]);
  const [listOnMap, setListOnMap] = useState(true);
  const [notes, setNotes] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [step, submitted]);

  if (!hydrated) return <div className="h-96" aria-hidden="true" />;

  const q = tradeQuote(lines, schedule);
  const sched = TRADE_SCHEDULES.find((s) => s.id === schedule)!;
  const firstDelivery = firstTradeDelivery();

  if (submitted || (trade && trade.status === "active")) {
    const t = membershipStore.get().trade;
    return (
      <div className="rounded-[22px] border border-driftwood bg-shell p-6 text-center sm:p-10" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#e3efe6] text-success">
          <CheckIcon className="size-7" />
        </span>
        <h3 ref={headingRef} tabIndex={-1} className="mt-5 text-[1.9rem] outline-none">
          {submitted ? "Application received" : "You have a trade account"}
        </h3>
        <p className="mx-auto mt-3 max-w-[520px] text-harbor">
          {submitted
            ? `In a real launch, we'd check license ${biz.license} and call ${contact.name.split(" ")[0]} within two business days. For this demo, ${biz.name} is approved now.`
            : `${t?.business.name ?? "Your business"} is set up with a ${TRADE_SCHEDULES.find((s) => s.id === t?.schedule)?.label.toLowerCase()} standing order.`}
        </p>
        {t && (
          <p className="mt-2 text-harbor">
            First delivery: <span className="font-semibold text-navy">{formatDate(t.nextDelivery)}</span>. Changes close {formatDate(cutoffFor(new Date(t.nextDelivery)), { weekday: "long", month: "long", day: "numeric", hour: "numeric" })}.
          </p>
        )}
        <ButtonLink href="/account" size="lg" className="mt-7">
          Open your Trade dashboard
        </ButtonLink>
      </div>
    );
  }

  function validateStep(s: number) {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (!biz.name.trim()) e["tr-biz"] = "Add the business name.";
      if (!biz.type) e["tr-type"] = "Choose the kind of business.";
      if (biz.license.trim().length < 5) e["tr-license"] = "Add your South Carolina beer and wine permit number. We check it before approving the account.";
      const a = validateAddress(address);
      for (const [k, v] of Object.entries(a)) e[`tra-${k}`] = v!;
    }
    if (s === 1) {
      if (!contact.name.trim()) e["tr-cname"] = "Add a contact name.";
      if (!/^\S+@\S+\.\S+$/.test(contact.email)) e["tr-email"] = "Add an email, like manager@yourbar.com.";
      if (contact.phone.replace(/\D/g, "").length < 10) e["tr-phone"] = "Add a 10-digit phone number.";
    }
    if (s === 2) {
      if (!estimate) e["tr-estimate"] = "Choose a rough estimate. It's fine to guess.";
    }
    if (s === 3 && !agree) e["tr-agree"] = "Please confirm the business holds a valid license to sell beer.";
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
      return;
    }
    membershipStore.set((s) => ({
      ...s,
      trade: {
        id: uid("trade-"),
        status: "active",
        approvedAt: new Date().toISOString(),
        business: { ...biz, address: { ...address, name: biz.name } },
        contact,
        estimate,
        schedule,
        lines: mergeLines(lines),
        nextDelivery: firstDelivery.toISOString(),
        skipped: [],
        listOnMap,
      },
    }));
    setSubmitted(true);
  }

  const addrErrors: AddressErrors = Object.fromEntries(
    Object.entries(errors)
      .filter(([k]) => k.startsWith("tra-"))
      .map(([k, v]) => [k.slice(4), v]),
  );

  return (
    <div className="rounded-[22px] border border-driftwood bg-shell p-5 sm:p-9">
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Application steps">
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
      <h3 ref={headingRef} tabIndex={-1} className="text-[1.6rem] outline-none sm:text-[1.9rem]">
        {["About your business", "Who should we talk to?", "Your standing order", "Check and send"][step]}
      </h3>

      {step === 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <TextField className="sm:col-span-2" id="tr-biz" label="Business name" autoComplete="organization" value={biz.name} error={errors["tr-biz"]} onChange={(e) => setBiz({ ...biz, name: e.target.value })} />
          <SelectField id="tr-type" label="Type of business" value={biz.type} error={errors["tr-type"]} onChange={(e) => setBiz({ ...biz, type: e.target.value })}>
            <option value="">Choose…</option>
            {TRADE_BUSINESS_TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </SelectField>
          <TextField id="tr-license" label="SC beer and wine permit #" value={biz.license} error={errors["tr-license"]} hint="Issued by the SC Department of Revenue." onChange={(e) => setBiz({ ...biz, license: e.target.value })} />
          <div className="sm:col-span-2">
            <p className="mb-3 mt-2 font-semibold">Delivery address</p>
            <AddressFields prefix="tra" value={address} errors={addrErrors} onChange={setAddress} />
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <TextField id="tr-cname" label="Contact name" autoComplete="name" value={contact.name} error={errors["tr-cname"]} onChange={(e) => setContact({ ...contact, name: e.target.value })} />
          <TextField id="tr-role" label="Role" optional value={contact.role} hint="For example, bar manager or F&B director." onChange={(e) => setContact({ ...contact, role: e.target.value })} />
          <TextField id="tr-email" type="email" label="Email" autoComplete="email" value={contact.email} error={errors["tr-email"]} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
          <TextField id="tr-phone" type="tel" label="Phone" autoComplete="tel" value={contact.phone} error={errors["tr-phone"]} onChange={(e) => setContact({ ...contact, phone: e.target.value })} />
        </div>
      )}

      {step === 2 && (
        <div className="mt-6 space-y-8">
          <SelectField id="tr-estimate" label="How many kegs do you expect to pour a month?" value={estimate} error={errors["tr-estimate"]} hint="A rough guess is fine. It helps us plan seasonal allocations." onChange={(e) => setEstimate(e.target.value)}>
            <option value="">Choose…</option>
            {ESTIMATES.map((x) => (
              <option key={x}>{x}</option>
            ))}
          </SelectField>
          <fieldset>
            <legend className="mb-3 font-semibold">Delivery schedule</legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {TRADE_SCHEDULES.map((s) => (
                <RadioCard key={s.id} name="tr-schedule" value={s.id} checked={schedule === s.id} onChange={() => setSchedule(s.id)} title={s.label} description={`About ${s.perMonth} ${s.perMonth === 1 ? "delivery" : "deliveries"} a month`} />
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-3 font-semibold">Kegs in each delivery</legend>
            <TradeLinesEditor lines={lines} onChange={setLines} idPrefix="apply" />
          </fieldset>
          <div className="rounded-xl bg-dune p-5">
            <TradeQuoteBox q={q} scheduleLabel={sched.label} />
          </div>
          <Checkbox id="tr-map" checked={listOnMap} onChange={setListOnMap} label="List us on the Find Our Beer map" hint="Free co-marketing: your name, area and what you pour." />
        </div>
      )}

      {step === 3 && (
        <div className="mt-6 space-y-5">
          <dl className="grid gap-px overflow-hidden rounded-xl border border-driftwood bg-driftwood sm:grid-cols-2">
            {[
              ["Business", `${biz.name} (${biz.type})`],
              ["Permit #", biz.license],
              ["Address", `${address.line1}, ${address.city}, ${address.state} ${address.zip}`],
              ["Contact", `${contact.name}, ${contact.email}`],
              ["Schedule", `${sched.label}, first delivery ${formatDate(firstDelivery)}`],
              ["Each delivery", lines.map((l) => `${l.qty} × ${KEGS[l.size].shortLabel} ${getBeer(l.beer)!.canName.join(" ")}`).join(", ")],
            ].map(([k, v]) => (
              <div key={k} className="bg-shell px-4 py-3">
                <dt className="text-sm text-slate">{k}</dt>
                <dd className="mt-0.5 font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="rounded-xl bg-dune p-5">
            <TradeQuoteBox q={q} scheduleLabel={sched.label} />
          </div>
          <TextArea id="tr-notes" label="Anything else?" optional value={notes} hint="Tap count, events coming up, delivery dock hours." onChange={(e) => setNotes(e.target.value)} />
          <div>
            <Checkbox id="tr-agree" checked={agree} onChange={(v) => { setAgree(v); setErrors({}); }} label="This business holds a valid South Carolina license to sell beer." hint="Demo only: nothing is sent and no account is created outside this browser." />
            {errors["tr-agree"] && <p className="mt-1.5 pl-8 text-sm font-medium text-error">{errors["tr-agree"]}</p>}
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-col-reverse gap-3 border-t border-driftwood pt-6 sm:flex-row sm:justify-between">
        {step > 0 ? (
          <Button variant="secondary" onClick={() => { setStep(step - 1); setErrors({}); }}>
            Back
          </Button>
        ) : (
          <p className="self-center text-sm text-slate">
            Questions first? Email {SITE.wholesaleEmail}
          </p>
        )}
        <Button size="lg" onClick={next}>
          {step === 3 ? "Send application" : `Continue to ${STEPS[step + 1].toLowerCase()}`}
        </Button>
      </div>
    </div>
  );
}
