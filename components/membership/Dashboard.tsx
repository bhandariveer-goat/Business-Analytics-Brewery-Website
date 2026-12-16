"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonLink, Button } from "@/components/ui/Button";
import { clearCart } from "@/lib/cart";
import { formatDate } from "@/lib/dates";
import { money } from "@/lib/format";
import { CLUB } from "@/data/pricing";
import { membershipStore, useMembership } from "@/lib/membership";
import { ordersStore, useOrders } from "@/lib/orders";
import { useHydrated, useNow } from "@/lib/store";
import { ClubPanel } from "./ClubPanel";
import { Card } from "./DashboardParts";
import { TradePanel } from "./TradePanel";

export function Dashboard() {
  const hydrated = useHydrated();
  const { club, trade } = useMembership();
  const { orders } = useOrders();
  const [tab, setTab] = useState<"club" | "trade">("club");
  const [confirmReset, setConfirmReset] = useState(false);
  const now = useNow();

  if (!hydrated) return <div className="h-96" aria-hidden="true" />;

  const both = club && trade;
  const showing = both ? tab : club ? "club" : trade ? "trade" : null;
  const justJoined = club && now - new Date(club.joinedAt).getTime() < 5 * 60000;

  return (
    <div className="space-y-12">
      {!club && !trade && (
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <p className="eyebrow text-slate">For people</p>
            <h2 className="mt-2 text-[1.7rem]">You&apos;re not in the Six-Pack Club yet</h2>
            <p className="mt-2 text-harbor">Six-packs every month or every other month, {Math.round(CLUB.discount * 100)}% under shop prices, and a free pint at the garden each month.</p>
            <ButtonLink href="/memberships/join" className="mt-6">
              Join the Six-Pack Club
            </ButtonLink>
          </Card>
          <Card>
            <p className="eyebrow text-slate">For businesses</p>
            <h2 className="mt-2 text-[1.7rem]">Pour our beer at your place</h2>
            <p className="mt-2 text-harbor">Standing keg orders with volume pricing and guaranteed seasonal kegs.</p>
            <ButtonLink href="/wholesale#apply" variant="secondary" className="mt-6">
              Apply for the Trade Program
            </ButtonLink>
          </Card>
        </div>
      )}

      {showing && (
        <div>
          {justJoined && showing === "club" && (
            <p className="mb-5 rounded-xl bg-navy px-5 py-4 text-shell">
              Welcome to the club, {club!.name.split(" ")[0]}. Your first box goes out {formatDate(club!.nextShipment, { month: "long", day: "numeric" })}. Show this page at the bar for your free pint.
            </p>
          )}
          {both && (
            <div role="tablist" aria-label="Memberships" className="mb-6 inline-flex rounded-full border border-driftwood bg-shell p-1">
              {(["club", "trade"] as const).map((t) => (
                <button
                  key={t}
                  role="tab"
                  type="button"
                  aria-selected={tab === t}
                  aria-controls={`panel-${t}`}
                  id={`tab-${t}`}
                  onClick={() => setTab(t)}
                  className={`min-h-10 rounded-full px-5 text-sm font-semibold ${tab === t ? "bg-navy text-shell" : "text-navy hover:bg-dune"}`}
                >
                  {t === "club" ? "Six-Pack Club" : "Trade Program"}
                </button>
              ))}
            </div>
          )}
          <div role={both ? "tabpanel" : undefined} id={`panel-${showing}`} aria-labelledby={both ? `tab-${showing}` : undefined}>
            {showing === "club" ? <ClubPanel club={club!} /> : <TradePanel trade={trade!} />}
          </div>
          {!both && (
            <p className="mt-8 text-sm text-slate">
              {club ? (
                <>
                  Run a bar or restaurant too?{" "}
                  <Link href="/wholesale#apply" className="font-semibold text-navy underline underline-offset-2">
                    Apply for the Trade Program
                  </Link>
                </>
              ) : (
                <>
                  Want beer at home as well?{" "}
                  <Link href="/memberships/join" className="font-semibold text-navy underline underline-offset-2">
                    Join the Six-Pack Club
                  </Link>
                </>
              )}
            </p>
          )}
        </div>
      )}

      <section aria-labelledby="orders-title">
        <h2 id="orders-title" className="text-[1.6rem]">
          One-time orders
        </h2>
        {orders.length === 0 ? (
          <p className="mt-3 text-harbor">
            No orders yet.{" "}
            <Link href="/shop" className="font-semibold text-navy underline underline-offset-2">
              Visit the shop
            </Link>
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-[var(--radius-card)] border border-driftwood bg-shell">
            <table className="w-full min-w-[560px] text-left text-[0.95rem]">
              <thead>
                <tr className="border-b border-driftwood text-sm text-slate">
                  <th scope="col" className="px-5 py-3 font-semibold">Order</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Placed</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Delivery</th>
                  <th scope="col" className="px-5 py-3 font-semibold">Tracking</th>
                  <th scope="col" className="px-5 py-3 text-right font-semibold">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-b border-driftwood last:border-0">
                    <th scope="row" className="px-5 py-3 font-semibold">{o.id}</th>
                    <td className="px-5 py-3">{formatDate(o.createdAt, { month: "short", day: "numeric" })}</td>
                    <td className="px-5 py-3">{o.method === "ship" ? "Shipped" : o.method === "local" ? "Local delivery" : "Pickup"}</td>
                    <td className="px-5 py-3 font-mono text-sm">{o.tracking ?? "None"}</td>
                    <td className="px-5 py-3 text-right tabular-nums">{money(o.totals.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section aria-labelledby="demo-title" className="border-t border-driftwood pt-8">
        <h2 id="demo-title" className="font-sans text-base font-semibold">
          Demo data
        </h2>
        <p className="mt-1 text-sm text-slate">Memberships, orders and your cart are stored in this browser only. Clear them to run the demo again from the start.</p>
        {!confirmReset ? (
          <Button size="sm" variant="secondary" className="mt-4" onClick={() => setConfirmReset(true)}>
            Clear demo data
          </Button>
        ) : (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <p className="text-sm font-semibold">Clear all memberships, orders and the cart?</p>
            <Button
              size="sm"
              onClick={() => {
                membershipStore.set({ club: null, trade: null });
                ordersStore.set({ orders: [], lastId: null });
                clearCart();
                setConfirmReset(false);
              }}
            >
              Yes, clear demo data
            </Button>
            <Button size="sm" variant="secondary" onClick={() => setConfirmReset(false)}>
              Keep it
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
