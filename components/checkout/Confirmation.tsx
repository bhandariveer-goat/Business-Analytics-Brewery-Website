"use client";

import { ButtonLink } from "@/components/ui/Button";
import { CheckIcon, IdIcon } from "@/components/ui/icons";
import { lineDetail, lineTitle, unitPrice } from "@/lib/cart";
import { formatDate } from "@/lib/dates";
import { money } from "@/lib/format";
import { useOrders } from "@/lib/orders";
import { useHydrated } from "@/lib/store";
import { stateName } from "@/data/shipping";
import { CLUB } from "@/data/pricing";
import { SITE, fullAddress } from "@/data/site";
import { LineThumb } from "./LineThumb";

export function Confirmation() {
  const hydrated = useHydrated();
  const { orders, lastId } = useOrders();
  const order = orders.find((o) => o.id === lastId);

  if (!hydrated) return <div className="h-96" aria-hidden="true" />;

  if (!order) {
    return (
      <div className="rounded-[var(--radius-card)] border border-driftwood bg-shell px-6 py-14 text-center">
        <h1 className="text-[1.8rem]">No recent order</h1>
        <p className="mt-2 text-harbor">When you place an order, its confirmation shows up here.</p>
        <ButtonLink href="/shop" className="mt-6">
          Shop beer
        </ButtonLink>
      </div>
    );
  }

  const sameDay = order.etaFrom.slice(0, 10) === order.etaTo.slice(0, 10);
  const eta = sameDay ? formatDate(order.etaFrom) : `${formatDate(order.etaFrom)} to ${formatDate(order.etaTo)}`;
  const methodLabel = order.method === "ship" ? "Shipping to your home" : order.method === "local" ? "Local delivery" : "Pickup at the brewery";

  return (
    <div className="mx-auto max-w-[820px]">
      <div className="text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#e3efe6] text-success">
          <CheckIcon className="size-7" />
        </span>
        <p className="eyebrow mt-5 text-slate">Order {order.id}</p>
        <h1 className="mt-2 text-[2.15rem] sm:text-[2.8rem]">Thanks, {order.contact.name.split(" ")[0]}. Your order is in.</h1>
        <p className="mt-3 text-harbor">
          A receipt would go to {order.contact.email}. This is a demo, so no email is sent and nothing was charged.
        </p>
      </div>

      <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-driftwood bg-driftwood sm:grid-cols-2">
        <div className="bg-shell p-6">
          <p className="text-sm text-slate">{order.method === "pickup" ? "Ready for pickup" : "Estimated delivery"}</p>
          <p className="mt-1 font-serif text-[1.4rem] leading-snug">{eta}</p>
          <p className="mt-1 text-sm text-harbor">{methodLabel}</p>
        </div>
        <div className="bg-shell p-6">
          {order.tracking ? (
            <>
              <p className="text-sm text-slate">Tracking number (sample)</p>
              <p className="mt-1 font-mono text-[1.15rem] tracking-wide">{order.tracking}</p>
              <p className="mt-1 text-sm text-harbor">{order.method === "ship" ? "Updates start once the carrier scans the box." : "We'll text you when the driver is on the way."}</p>
            </>
          ) : (
            <>
              <p className="text-sm text-slate">Pick up at</p>
              <p className="mt-1 font-semibold">{fullAddress()}</p>
              <p className="mt-1 text-sm text-harbor">{SITE.pickupHours}</p>
            </>
          )}
        </div>
      </div>

      <div className="mt-6 flex gap-4 rounded-xl border-2 border-navy bg-shell p-5">
        <IdIcon className="size-7 shrink-0" />
        <p className="text-harbor">
          <span className="font-semibold text-navy">
            {order.method === "ship" ? "Adult signature required. " : order.method === "local" ? "ID check at the door. " : "Bring your ID. "}
          </span>
          {order.method === "ship"
            ? "Someone 21 or older needs to sign for the box with a photo ID. The carrier won't leave it at the door."
            : order.method === "local"
              ? "Someone 21 or older needs to be there to receive it."
              : `The name on the ID should match ${order.contact.name}.`}
        </p>
      </div>

      {order.address && (
        <div className="mt-6 rounded-[var(--radius-card)] border border-driftwood bg-shell p-6">
          <p className="text-sm text-slate">{order.method === "ship" ? "Shipping to" : "Delivering to"}</p>
          <address className="mt-1 not-italic leading-relaxed">
            {order.address.name}
            <br />
            {order.address.line1}
            {order.address.line2 && `, ${order.address.line2}`}
            <br />
            {order.address.city}, {stateName(order.address.state)} {order.address.zip}
          </address>
        </div>
      )}

      <div className="mt-6 rounded-[var(--radius-card)] border border-driftwood bg-shell p-6">
        <h2 className="text-[1.4rem]">What you ordered</h2>
        <ul className="mt-4 divide-y divide-driftwood">
          {order.lines.map((l) => (
            <li key={l.id} className="flex items-center gap-4 py-4">
              <LineThumb line={l} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{lineTitle(l)}</p>
                <p className="text-sm text-slate">
                  Qty {l.qty} · {lineDetail(l)}
                </p>
              </div>
              <p className="font-semibold tabular-nums">{money(unitPrice(l) * l.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-2 space-y-2 border-t border-driftwood pt-4 text-[0.95rem]">
          <div className="flex justify-between">
            <dt className="text-harbor">Subtotal</dt>
            <dd className="tabular-nums">{money(order.totals.subtotal)}</dd>
          </div>
          {order.totals.deposits > 0 && (
            <div className="flex justify-between">
              <dt className="text-harbor">Keg deposits (refundable)</dt>
              <dd className="tabular-nums">{money(order.totals.deposits)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-harbor">Delivery</dt>
            <dd className="tabular-nums">{order.totals.shipping ? money(order.totals.shipping) : "Free"}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-harbor">Estimated tax</dt>
            <dd className="tabular-nums">{money(order.totals.tax)}</dd>
          </div>
          <div className="flex justify-between border-t border-driftwood pt-3 text-lg font-semibold">
            <dt>Total</dt>
            <dd className="tabular-nums">{money(order.totals.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
        <ButtonLink href="/shop">Keep shopping</ButtonLink>
        <ButtonLink href="/memberships" variant="secondary">
          Save {Math.round(CLUB.discount * 100)}% with the Six-Pack Club
        </ButtonLink>
      </div>
    </div>
  );
}
