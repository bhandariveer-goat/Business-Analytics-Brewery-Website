"use client";

import { useState } from "react";
import { getBeer } from "@/data/beers";
import { ACCOUNTS, type Account } from "@/data/accounts";
import { useMembership } from "@/lib/membership";
import { useHydrated } from "@/lib/store";

const TYPES = ["All", "Bar", "Restaurant", "Golf club", "Hotel", "Bottle shop"] as const;

export function FindBeerList() {
  const hydrated = useHydrated();
  const { trade } = useMembership();
  const [type, setType] = useState<(typeof TYPES)[number]>("All");

  const extra: Account[] =
    hydrated && trade && trade.status === "active" && trade.listOnMap
      ? [
          {
            name: trade.business.name,
            type: (["Bar", "Restaurant", "Golf club", "Hotel", "Bottle shop"].find((t) => trade.business.type.toLowerCase().startsWith(t.toLowerCase().split(" ")[0])) ?? "Bar") as Account["type"],
            area: trade.business.address.city || "Myrtle Beach",
            pours: Array.from(new Set(trade.lines.map((l) => l.beer))),
            format: "Draft",
            tradeMember: true,
          },
        ]
      : [];
  const all = [...extra, ...ACCOUNTS];
  const shown = type === "All" ? all : all.filter((a) => a.type === type);

  return (
    <div>
      <div role="group" aria-label="Filter by type of place" className="flex flex-wrap gap-2">
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={type === t}
            onClick={() => setType(t)}
            className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${type === t ? "border-navy bg-navy text-shell" : "border-driftwood bg-shell hover:border-navy"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <ul className="mt-6 divide-y divide-driftwood border-y border-driftwood">
        {shown.map((a, i) => (
          <li key={a.name + i} className="grid gap-2 py-5 sm:grid-cols-[1.2fr_1fr_1.4fr] sm:items-center">
            <div>
              <p className="font-semibold">
                {a.name}
                {i === 0 && extra.length > 0 && type === "All" && <span className="ml-2 rounded-full bg-[#e9f3ec] px-2 py-0.5 text-xs text-success">Your business</span>}
              </p>
              <p className="text-sm text-slate">
                {a.type} · {a.area}
              </p>
            </div>
            <p className="text-sm text-harbor">
              {a.format}
              {a.tradeMember && " · Trade partner"}
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {a.pours.map((slug) => {
                const b = getBeer(slug);
                if (!b) return null;
                return (
                  <li key={slug} className="inline-flex items-center gap-1.5 rounded-full border border-driftwood bg-shell px-2.5 py-1 text-xs font-semibold">
                    <span className="size-2 rounded-full" style={{ background: b.colors.band }} aria-hidden="true" />
                    {b.canName.join(" ")}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p className="py-8 text-harbor">No places of that type yet.</p>}
    </div>
  );
}
