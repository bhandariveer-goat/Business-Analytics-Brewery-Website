"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, RadioCard, SelectField, TextField } from "@/components/ui/Field";
import { BoxIcon, IdIcon, StoreIcon, TruckIcon } from "@/components/ui/icons";
import { Note } from "@/components/ui/layout";
import { LegalNote } from "@/components/site/LegalNote";
import { clearCart, hasKegs, lineTitle, totalsFor, unitPrice, useCart, type DeliveryMethod } from "@/lib/cart";
import { addBusinessDays, addDays, ageOn, formatDate, toISODate } from "@/lib/dates";
import { money } from "@/lib/format";
import { orderNumber, saveOrder, trackingNumber } from "@/lib/orders";
import { useHydrated } from "@/lib/store";
import { emptyAddress, type Address } from "@/lib/types";
import { SHIPPING_RATES } from "@/data/pricing";
import { LOCAL_DELIVERY_RADIUS_MILES, SHIPPABLE_STATES, TRANSIT_DAYS, canShipTo, inLocalDeliveryArea, stateName } from "@/data/shipping";
import { SITE } from "@/data/site";
import { AddressFields, validateAddress, type AddressErrors } from "./AddressFields";
import { LineThumb } from "./LineThumb";

type Errors = Record<string, string>;

export function CheckoutView() {
  const hydrated = useHydrated();
  const router = useRouter();
  const { lines } = useCart();
  const kegs = hasKegs(lines);

  const [contact, setContact] = useState({ name: "", email: "", phone: "" });
  const [method, setMethod] = useState<DeliveryMethod | null>(null);
  const [address, setAddress] = useState<Address>(emptyAddress);
  const [dob, setDob] = useState("");
  const [pickupDay, setPickupDay] = useState("");
  const [ageOk, setAgeOk] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [placing, setPlacing] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const totals = totalsFor(lines, method);
  const blockedState = method === "ship" && address.state && !canShipTo(address.state) ? address.state : null;
  const outsideLocal = method === "local" && /^\d{5}/.test(address.zip) && !inLocalDeliveryArea(address.zip);

  if (!hydrated) return <div className="h-96" aria-hidden="true" />;

  const pickupDays = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i + 1));

  if (placing) {
    return (
      <p role="status" className="py-20 text-center text-lg text-harbor">
        Placing your order…
      </p>
    );
  }

  if (!lines.length) {
    return (
      <div className="rounded-[var(--radius-card)] border border-driftwood bg-shell px-6 py-14 text-center">
        <h2 className="text-[1.6rem]">There&apos;s nothing to check out yet</h2>
        <p className="mt-2 text-harbor">Your cart is empty.</p>
        <ButtonLink href="/shop" className="mt-6">
          Shop beer
        </ButtonLink>
      </div>
    );
  }

  function validate(): Errors {
    const e: Errors = {};
    if (!contact.name.trim()) e["co-name"] = "Add your name.";
    if (!/^\S+@\S+\.\S+$/.test(contact.email)) e["co-email"] = "Add an email we can send the receipt to, like you@example.com.";
    if (contact.phone.replace(/\D/g, "").length < 10) e["co-phone"] = "Add a 10-digit phone number so the driver or carrier can reach you.";
    if (!method) e["method"] = "Choose how you'd like to get your order.";
    if (method === "ship" || method === "local") {
      const a: AddressErrors = validateAddress(address);
      for (const [k, v] of Object.entries(a)) e[`ad-${k}`] = v!;
      if (method === "ship" && address.state && !canShipTo(address.state)) e["ad-state"] = `We can't ship to ${stateName(address.state)}. Choose pickup or local delivery below.`;
      if (method === "local" && !e["ad-zip"] && !inLocalDeliveryArea(address.zip)) e["ad-zip"] = `That ZIP is outside our local delivery area (about ${LOCAL_DELIVERY_RADIUS_MILES} miles).`;
      if (!dob) e["dob"] = "Add your date of birth.";
      else if (!(ageOn(dob) >= 21)) e["dob"] = "The person ordering has to be 21 or older.";
    }
    if (method === "pickup" && !pickupDay) e["pickup-day"] = "Choose a pickup day.";
    if (!ageOk) e["age-ok"] = "Please confirm you're 21 or older.";
    return e;
  }

  function placeOrder(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      const el = document.getElementById(first === "method" ? "method-ship" : first);
      el?.focus();
      el?.scrollIntoView({ block: "center", behavior: "smooth" });
      return;
    }
    const now = new Date();
    let etaFrom = now;
    let etaTo = now;
    if (method === "ship") {
      etaFrom = addBusinessDays(now, TRANSIT_DAYS.ship.min);
      etaTo = addBusinessDays(now, TRANSIT_DAYS.ship.max);
    } else if (method === "local") {
      etaFrom = addBusinessDays(now, TRANSIT_DAYS.local.min);
      etaTo = addBusinessDays(now, TRANSIT_DAYS.local.max);
    } else {
      etaFrom = etaTo = new Date(pickupDay + "T12:00:00");
    }
    setPlacing(true);
    saveOrder({
      id: orderNumber(),
      createdAt: now.toISOString(),
      lines,
      totals,
      method: method!,
      contact,
      address: method === "pickup" ? undefined : address,
      tracking: method === "ship" ? trackingNumber("SHP") : method === "local" ? trackingNumber("LCL") : undefined,
      etaFrom: etaFrom.toISOString(),
      etaTo: etaTo.toISOString(),
    });
    clearCart();
    router.push("/checkout/confirmation");
  }

  const errorCount = Object.keys(errors).length;
  const clearError = (k: string) => {
    if (errors[k]) setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([key]) => key !== k)));
  };
  const addrErrors: AddressErrors = Object.fromEntries(
    Object.entries(errors)
      .filter(([k]) => k.startsWith("ad-"))
      .map(([k, v]) => [k.slice(3), v]),
  );

  return (
    <form onSubmit={placeOrder} noValidate className="grid gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
      <div className="space-y-10">
        {errorCount > 0 && (
          <div role="alert" className="rounded-xl border border-[#e3b9bd] bg-[#fbeeee] px-5 py-4 text-[#7a2530]">
            <p className="font-semibold">A few things need a look before we can place the order:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {Object.entries(errors).map(([k, v]) => (
                <li key={k}>
                  <a href={`#${k === "method" ? "method-ship" : k}`} className="underline underline-offset-2">
                    {v}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <fieldset>
          <legend className="font-serif text-[1.6rem]">1. Contact</legend>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <TextField className="sm:col-span-2" id="co-name" label="Full name" autoComplete="name" value={contact.name} error={errors["co-name"]} onChange={(e) => { setContact({ ...contact, name: e.target.value }); clearError("co-name"); }} />
            <TextField id="co-email" type="email" label="Email" autoComplete="email" value={contact.email} error={errors["co-email"]} hint="For your receipt and tracking updates." onChange={(e) => { setContact({ ...contact, email: e.target.value }); clearError("co-email"); }} />
            <TextField id="co-phone" type="tel" label="Phone" autoComplete="tel" value={contact.phone} error={errors["co-phone"]} hint="Only used about this order." onChange={(e) => { setContact({ ...contact, phone: e.target.value }); clearError("co-phone"); }} />
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-serif text-[1.6rem]">2. How do you want it?</legend>
          <div className="mt-5 grid gap-3" id="method-group">
            <div id="method-ship" tabIndex={-1} className="outline-none">
              <RadioCard
                name="method"
                value="ship"
                checked={method === "ship"}
                onChange={() => { setMethod("ship"); clearError("method"); }}
                disabled={kegs}
                icon={<BoxIcon className="size-5" />}
                title="Ship to my home"
                aside={kegs ? undefined : money(SHIPPING_RATES.flatRatePerSixPack * totals.packs)}
                description={
                  kegs
                    ? "Not available: kegs and barrels are pickup or local delivery only. Remove the kegs to ship six-packs."
                    : `${money(SHIPPING_RATES.flatRatePerSixPack)} per six-pack, 3 to 5 business days. Adult signature required.`
                }
              />
            </div>
            <RadioCard
              name="method"
              value="local"
              checked={method === "local"}
              onChange={() => { setMethod("local"); clearError("method"); }}
              icon={<TruckIcon className="size-5" />}
              title="Local delivery"
              aside={money(kegs ? SHIPPING_RATES.localKegDeliveryFee : SHIPPING_RATES.localDeliveryFee)}
              description={`Myrtle Beach area, within about ${LOCAL_DELIVERY_RADIUS_MILES} miles. 1 to 2 business days. ID checked at the door.`}
            />
            <RadioCard
              name="method"
              value="pickup"
              checked={method === "pickup"}
              onChange={() => { setMethod("pickup"); clearError("method"); }}
              icon={<StoreIcon className="size-5" />}
              title="Pickup at the brewery"
              aside="Free"
              description={`${SITE.pickupHours}. Bring a photo ID.`}
            />
          </div>
          {errors["method"] && <p className="mt-2 text-sm font-medium text-error">{errors["method"]}</p>}
        </fieldset>

        {(method === "ship" || method === "local") && (
          <fieldset>
            <legend className="font-serif text-[1.6rem]">3. {method === "ship" ? "Shipping address" : "Delivery address"}</legend>
            <div className="mt-5">
              <AddressFields
                prefix="ad"
                value={address}
                errors={addrErrors}
                onChange={(a) => {
                  setAddress(a);
                  setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([k]) => !k.startsWith("ad-"))));
                }}
                stateHint={method === "ship" ? `We ship to ${SHIPPABLE_STATES.length} states for now.` : undefined}
              />
            </div>

            {blockedState && (
              <div role="status" className="mt-5 rounded-xl border border-[#e5c9a6] bg-[#fbf1e3] p-5 text-[#6b3f17]">
                <p className="font-semibold">We can&apos;t ship beer to {stateName(blockedState)} yet.</p>
                <p className="mt-1 text-sm leading-relaxed">
                  Every state has its own rules for shipping alcohol, and {stateName(blockedState)} isn&apos;t on our list. If you&apos;re visiting Myrtle Beach, you can pick it up at the brewery for free, or have it delivered to where you&apos;re staying.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button size="sm" onClick={() => { setMethod("pickup"); setErrors({}); }}>
                    Switch to pickup
                  </Button>
                  <Button size="sm" variant="secondary" onClick={() => { setMethod("local"); setAddress({ ...address, state: "SC", zip: "" }); setErrors({}); }}>
                    Deliver to a local address
                  </Button>
                </div>
              </div>
            )}
            {outsideLocal && !errors["ad-zip"] && (
              <Note tone="warn" className="mt-5">
                {address.zip} looks outside our local delivery area. You can still pick up at the brewery, or choose shipping if your state is on our list.
              </Note>
            )}

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <TextField
                id="dob"
                type="date"
                label="Your date of birth"
                value={dob}
                max={toISODate(new Date())}
                error={errors["dob"]}
                hint="You must be 21 or older to order."
                onChange={(e) => { setDob(e.target.value); clearError("dob"); }}
                onBlur={() => dob && !(ageOn(dob) >= 21) && setErrors((p) => ({ ...p, dob: "The person ordering has to be 21 or older." }))}
              />
            </div>

            <div className="mt-6 flex gap-4 rounded-xl border-2 border-navy bg-shell p-5">
              <IdIcon className="size-7 shrink-0" />
              <div>
                <p className="font-semibold">{method === "ship" ? "An adult 21 or older must sign for this box" : "An adult 21 or older must be there to receive it"}</p>
                <p className="mt-1 text-sm text-harbor">
                  {method === "ship"
                    ? "The carrier will check a photo ID and won't leave the box at the door. If no one 21+ is home, they'll try again the next business day, then hold it at a local pickup point."
                    : "Our driver checks a photo ID at the door. If no one 21 or older is there, the order comes back to the brewery for pickup."}
                </p>
              </div>
            </div>
          </fieldset>
        )}

        {method === "pickup" && (
          <fieldset>
            <legend className="font-serif text-[1.6rem]">3. Pickup day</legend>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <SelectField id="pickup-day" label="Day" value={pickupDay} error={errors["pickup-day"]} hint={SITE.pickupHours} onChange={(e) => { setPickupDay(e.target.value); clearError("pickup-day"); }}>
                <option value="">Choose a day…</option>
                {pickupDays.map((d) => (
                  <option key={d.toISOString()} value={toISODate(d)}>
                    {formatDate(d)}
                  </option>
                ))}
              </SelectField>
            </div>
            <Note className="mt-5">Bring a photo ID that matches the name on the order. We&apos;ll text you when it&apos;s ready.</Note>
          </fieldset>
        )}

        <fieldset>
          <legend className="font-serif text-[1.6rem]">{method ? "4" : "3"}. Payment</legend>
          <div className="mt-5 rounded-xl border border-driftwood bg-dune p-5 text-harbor">
            <p className="font-semibold text-navy">Demo checkout, nothing is charged</p>
            <p className="mt-1 text-sm">
              This is a school project, so we don&apos;t ask for a card. When you place the order, it&apos;s saved in this browser only and you&apos;ll see a sample confirmation and tracking number.
            </p>
          </div>
          <div className="mt-5">
            <Checkbox
              id="age-ok"
              checked={ageOk}
              onChange={(v) => { setAgeOk(v); clearError("age-ok"); }}
              label="I'm 21 or older, and so is whoever will receive this order."
              hint="South Carolina law requires it, and we check ID on every handoff."
            />
            {errors["age-ok"] && <p className="mt-1.5 pl-8 text-sm font-medium text-error">{errors["age-ok"]}</p>}
          </div>
        </fieldset>

        <LegalNote />
      </div>

      <aside aria-labelledby="order-summary" className="h-fit lg:sticky lg:top-28">
        <div ref={summaryRef} className="rounded-[var(--radius-card)] border border-driftwood bg-shell p-6">
          <div className="flex items-baseline justify-between">
            <h2 id="order-summary" className="text-[1.5rem]">
              Your order
            </h2>
            <Link href="/cart" className="text-sm font-semibold underline underline-offset-4">
              Edit cart
            </Link>
          </div>
          <ul className="mt-5 space-y-4">
            {lines.map((l) => (
              <li key={l.id} className="flex items-center gap-3">
                <LineThumb line={l} />
                <div className="min-w-0 flex-1 text-sm">
                  <p className="font-semibold leading-snug">{lineTitle(l)}</p>
                  <p className="text-slate">Qty {l.qty}</p>
                </div>
                <p className="text-sm font-semibold tabular-nums">{money(unitPrice(l) * l.qty)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2.5 border-t border-driftwood pt-5 text-[0.95rem]">
            <div className="flex justify-between">
              <dt className="text-harbor">Subtotal</dt>
              <dd className="font-semibold tabular-nums">{money(totals.subtotal)}</dd>
            </div>
            {totals.deposits > 0 && (
              <div className="flex justify-between">
                <dt className="text-harbor">Keg deposits (refundable)</dt>
                <dd className="font-semibold tabular-nums">{money(totals.deposits)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-harbor">{method === "ship" ? "Shipping" : method === "local" ? "Local delivery" : method === "pickup" ? "Pickup" : "Delivery"}</dt>
              <dd className="font-semibold tabular-nums">{method ? (totals.shipping ? money(totals.shipping) : "Free") : "Choose a method"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-harbor">Estimated tax</dt>
              <dd className="font-semibold tabular-nums">{money(totals.tax)}</dd>
            </div>
            <div className="flex justify-between border-t border-driftwood pt-3 text-lg">
              <dt className="font-semibold">Total</dt>
              <dd className="font-serif tabular-nums">{money(totals.total)}</dd>
            </div>
          </dl>
          <Button type="submit" size="lg" className="mt-6 w-full">
            Place order (demo)
          </Button>
          <p className="mt-3 text-center text-xs text-slate">No payment is taken. Orders are saved in this browser only.</p>
        </div>
      </aside>
    </form>
  );
}
