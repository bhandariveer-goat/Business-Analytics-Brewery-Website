import { ChevronDown } from "./icons";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-driftwood border-y border-driftwood">
      {items.map((item) => (
        <details key={item.q} className="group py-1">
          <summary className="flex min-h-14 items-center justify-between gap-4 py-3 text-[1.05rem] font-semibold text-navy">
            {item.q}
            <ChevronDown className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="pb-5 pr-8 text-harbor">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
