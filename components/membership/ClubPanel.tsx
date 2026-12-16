"use client";

import { useState } from "react";
import { AddressFields, validateAddress, type AddressErrors } from "@/components/checkout/AddressFields";
import { SixPack } from "@/components/can/SixPack";
import { CanPicker, fillRemaining, sampleSix } from "@/components/shop/CanPicker";
import { Button } from "@/components/ui/Button";
import { RadioCard } from "@/components/ui/Field";
import { BoxIcon, StoreIcon, TruckIcon } from "@/components/ui/icons";
import { AVAILABLE_BEERS, CURRENT_SEASONAL, getBeer } from "@/data/beers";
import { CLUB_FREQUENCIES, CLUB_TIERS, clubQuote, curatedMix, type ClubFrequency, type ClubPacks } from "@/data/memberships";
import { LOCAL_DELIVERY_RADIUS_MILES, canShipTo, inLocalDeliveryArea, stateName } from "@/data/shipping";
import { fullAddress } from "@/data/site";
import type { DeliveryMethod } from "@/lib/cart";
import { addMonths, formatDate } from "@/lib/dates";
import { money } from "@/lib/format";
import { updateClub, type ClubMembership } from "@/lib/membership";
import type { Address } from "@/lib/types";
import { Card, CardHeader, ConfirmCancel, Saved } from "./DashboardParts";

type Panel = null | "cans" | "plan" | "delivery";

export function ClubPanel({ club }: { club: ClubMembership }) {
  const [open, setOpen] = useState<Panel>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const freq = CLUB_FREQUENCIES.find((f) => f.id === club.frequency)!;
  const tier = CLUB_TIERS.find((t) => t.packs === club.packs)!;
  const mix = club.mix ?? curatedMix(club.packs);
  const quote = clubQuote(club.packs, club.delivery);
  const step = club.frequency === "monthly" ? 1 : 2;
  const active = club.status === "active";

  function done(msg: string) {
    setOpen(null);
    setSaved(msg);
  }

  if (!active) {
    return (
      <Card>
        <CardHeader eyebrow="Six-Pack Club" title="Your membership is cancelled" />
        <p className="mt-3 text-harbor">No more boxes will go out. Your settings are saved if you want to come back.</p>
        <Button className="mt-6" onClick={() => { updateClub({ status: "active" }); setSaved("Welcome back. Your next box is on the schedule."); }}>
          Restart my membership
        </Button>
      </Card>
    );
  }

  const nextDate = new Date(club.nextShipment);

  return (
    <div className="space-y-5">
      <div aria-live="polite">{saved && <Saved text={saved} onClose={() => setSaved(null)} />}</div>

      <Card>
        <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div className="order-2 md:order-1">
            <CardHeader eyebrow="Six-Pack Club · Next box" title={formatDate(nextDate)} />
            <p className="mt-2 text-harbor">
              {tier.name}, {freq.label.toLowerCase()} · {club.mix ? "your mix" : "brewers' pick"}
            </p>
            <ul className="mt-4 space-y-1 text-[0.95rem]">
              {AVAILABLE_BEERS.map((b) => [b.slug, mix[b.slug] ?? 0] as const)
                .filter(([, n]) => n > 0)
                .map(([slug, n]) => (
                  <li key={slug} className="flex justify-between gap-4 border-b border-driftwood/70 py-1.5">
                    <span>{getBeer(slug)?.name}</span>
                    <span className="font-semibold tabular-nums">{n}</span>
                  </li>
                ))}
            </ul>
            <p className="mt-4 text-sm text-harbor">
              {club.delivery === "pickup" ? `Pickup at ${fullAddress()}` : `${club.delivery === "ship" ? "Shipping" : "Local delivery"} to ${club.address.line1}, ${club.address.city}, ${club.address.state}`}
            </p>
            <p className="mt-1 text-sm font-semibold">
              {money(quote.memberSubtotal + quote.memberShipping)} per box{quote.memberShipping === 0 && club.delivery !== "pickup" ? ", free shipping" : ""}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                variant="secondary"
                onClick={() => {
                  const nd = addMonths(nextDate, step);
                  updateClub({ nextShipment: nd.toISOString(), skipped: [...club.skipped, club.nextShipment] });
                  setSaved(`Skipped the ${formatDate(nextDate, { month: "long", day: "numeric" })} box. Your next one goes out ${formatDate(nd, { month: "long", day: "numeric" })}.`);
                }}
              >
                Skip this box
              </Button>
              {club.skipped.length > 0 && (
                <Button
                  variant="quiet"
                  onClick={() => {
                    const last = club.skipped[club.skipped.length - 1];
                    updateClub({ nextShipment: last, skipped: club.skipped.slice(0, -1) });
                    setSaved(`Un-skipped. Your next box goes out ${formatDate(last, { month: "long", day: "numeric" })}.`);
                  }}
                >
                  Undo skip
                </Button>
              )}
            </div>
          </div>
          <div className="order-1 rounded-xl bg-dune px-[8%] pb-[4%] pt-[6%] md:order-2">
            <SixPack beers={sampleSix(AVAILABLE_BEERS, mix)} title="Club Box" className="w-full" />
          </div>
        </div>
      </Card>

      <EditCard
        title="Cans in each box"
        summary={club.mix ? "Your own mix" : `Brewers' pick, about a third ${CURRENT_SEASONAL.canName.join(" ")}`}
        open={open === "cans"}
        onOpen={() => setOpen("cans")}
        onClose={() => setOpen(null)}
      >
        <CansEditor club={club} onDone={done} onCancel={() => setOpen(null)} />
      </EditCard>

      <EditCard title="Plan and frequency" summary={`${tier.name}, ${freq.label.toLowerCase()}`} open={open === "plan"} onOpen={() => setOpen("plan")} onClose={() => setOpen(null)}>
        <PlanEditor club={club} onDone={done} onCancel={() => setOpen(null)} />
      </EditCard>

      <EditCard
        title="Delivery and address"
        summary={club.delivery === "pickup" ? "Pickup at the garden" : `${club.delivery === "ship" ? "Ship" : "Local delivery"} to ${club.address.name}, ${club.address.line1}, ${club.address.city}`}
        open={open === "delivery"}
        onOpen={() => setOpen("delivery")}
        onClose={() => setOpen(null)}
      >
        <DeliveryEditor club={club} onDone={done} onCancel={() => setOpen(null)} />
      </EditCard>

      <ConfirmCancel
        what="Six-Pack Club membership"
        detail="Boxes stop right away. You can restart any time."
        onConfirm={() => {
          updateClub({ status: "cancelled" });
          setSaved(null);
        }}
      />
    </div>
  );
}

function EditCard({ title, summary, open, onOpen, onClose, children }: { title: string; summary: string; open: boolean; onOpen: () => void; onClose: () => void; children: React.ReactNode }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[1.3rem]">{title}</h3>
          {!open && <p className="mt-1 text-harbor">{summary}</p>}
        </div>
        {!open ? (
          <Button size="sm" variant="secondary" onClick={onOpen}>
            Change<span className="sr-only"> {title.toLowerCase()}</span>
          </Button>
        ) : (
          <Button size="sm" variant="quiet" onClick={onClose}>
            Close
          </Button>
        )}
      </div>
      {open && <div className="mt-5">{children}</div>}
    </Card>
  );
}

function CansEditor({ club, onDone, onCancel }: { club: ClubMembership; onDone: (m: string) => void; onCancel: () => void }) {
  const total = club.packs * 6;
  const [custom, setCustom] = useState(club.mix !== null);
  const [mix, setMix] = useState<Record<string, number>>(club.mix ?? curatedMix(club.packs));
  const [error, setError] = useState<string | null>(null);
  const picked = Object.values(mix).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-5">
      <fieldset className="grid gap-3 sm:grid-cols-2">
        <legend className="sr-only">Mix</legend>
        <RadioCard name="dash-mix" value="curated" checked={!custom} onChange={() => setCustom(false)} title="Brewers' pick" description="Changes with the seasons." />
        <RadioCard name="dash-mix" value="custom" checked={custom} onChange={() => setCustom(true)} title="I'll choose" description={`Pick all ${total} cans.`} />
      </fieldset>
      {custom && (
        <div>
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
          <CanPicker beers={AVAILABLE_BEERS} value={mix} onChange={(m) => { setMix(m); setError(null); }} total={total} idPrefix="dash" />
        </div>
      )}
      {error && <p className="text-sm font-medium text-error">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <Button
          onClick={() => {
            if (custom && picked !== total) {
              setError(`Pick ${total - picked} more ${total - picked === 1 ? "can" : "cans"} to fill ${club.packs} six-packs.`);
              return;
            }
            updateClub({ mix: custom ? mix : null });
            onDone("Cans updated for your next box.");
          }}
        >
          Save cans
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

function PlanEditor({ club, onDone, onCancel }: { club: ClubMembership; onDone: (m: string) => void; onCancel: () => void }) {
  const [packs, setPacks] = useState<ClubPacks>(club.packs);
  const [frequency, setFrequency] = useState<ClubFrequency>(club.frequency);
  const q = clubQuote(packs, club.delivery);
  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-3 font-semibold">Six-packs per box</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {CLUB_TIERS.map((t) => (
            <RadioCard key={t.packs} name="dash-packs" value={String(t.packs)} checked={packs === t.packs} onChange={() => setPacks(t.packs)} title={t.name} description={money(clubQuote(t.packs, club.delivery).memberSubtotal)} />
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="mb-3 font-semibold">How often</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {CLUB_FREQUENCIES.map((f) => (
            <RadioCard key={f.id} name="dash-freq" value={f.id} checked={frequency === f.id} onChange={() => setFrequency(f.id)} title={f.label} />
          ))}
        </div>
      </fieldset>
      <p className="text-harbor">
        New price: <span className="font-semibold text-navy">{money(q.memberSubtotal + q.memberShipping)} per box</span>
        {packs !== club.packs && club.mix && " · Your custom mix will reset to the brewers' pick so the can count matches. You can change it after."}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button
          onClick={() => {
            updateClub({ packs, frequency, mix: packs !== club.packs ? null : club.mix });
            onDone("Plan updated. It starts with your next box.");
          }}
        >
          Save plan
        </Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}

function DeliveryEditor({ club, onDone, onCancel }: { club: ClubMembership; onDone: (m: string) => void; onCancel: () => void }) {
  const [method, setMethod] = useState<DeliveryMethod>(club.delivery);
  const [address, setAddress] = useState<Address>(club.address);
  const [errors, setErrors] = useState<AddressErrors>({});
  const blocked = method === "ship" && address.state && !canShipTo(address.state);

  function save() {
    if (method !== "pickup") {
      const e = validateAddress(address);
      if (method === "ship" && address.state && !canShipTo(address.state)) e.state = `We can't ship to ${stateName(address.state)}.`;
      if (method === "local" && !e.zip && !inLocalDeliveryArea(address.zip)) e.zip = `Outside our local delivery area (about ${LOCAL_DELIVERY_RADIUS_MILES} miles).`;
      setErrors(e);
      const first = Object.keys(e)[0];
      if (first) {
        document.getElementById(`dd-${first}`)?.focus();
        return;
      }
    }
    updateClub({ delivery: method, address: method === "pickup" ? club.address : address });
    onDone("Delivery details saved.");
  }

  return (
    <div className="space-y-6">
      <fieldset className="grid gap-3">
        <legend className="mb-3 font-semibold">Delivery method</legend>
        <RadioCard name="dash-method" value="ship" checked={method === "ship"} onChange={() => setMethod("ship")} icon={<BoxIcon className="size-5" />} title="Ship to my home" description="Adult 21+ signature required." />
        <RadioCard name="dash-method" value="local" checked={method === "local"} onChange={() => setMethod("local")} icon={<TruckIcon className="size-5" />} title="Local delivery" description={`Within about ${LOCAL_DELIVERY_RADIUS_MILES} miles.`} />
        <RadioCard name="dash-method" value="pickup" checked={method === "pickup"} onChange={() => setMethod("pickup")} icon={<StoreIcon className="size-5" />} title="Pick up at the garden" />
      </fieldset>
      {method !== "pickup" && (
        <>
          <AddressFields prefix="dd" value={address} errors={errors} onChange={(a) => { setAddress(a); setErrors({}); }} />
          {blocked && (
            <p role="status" className="rounded-xl border border-[#e5c9a6] bg-[#fbf1e3] p-4 text-sm text-[#6b3f17]">
              We can&apos;t ship beer to {stateName(address.state)} yet. Choose pickup, or an address in a state we ship to.
            </p>
          )}
        </>
      )}
      <div className="flex flex-wrap gap-3">
        <Button onClick={save}>Save delivery</Button>
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
