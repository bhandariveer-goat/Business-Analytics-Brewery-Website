import type { ReactNode } from "react";

export function Container({ children, className = "", narrow = false }: { children: ReactNode; className?: string; narrow?: boolean }) {
  return <div className={`mx-auto w-full ${narrow ? "max-w-[880px]" : "max-w-[1200px]"} px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow text-slate ${className}`}>{children}</p>;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  id,
  as: As = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  id?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-[640px] text-center" : "max-w-[640px]"}>
      {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
      <As id={id} className={As === "h1" ? "text-[2.15rem] sm:text-[3.25rem]" : "text-[1.75rem] sm:text-[2.5rem]"}>
        {title}
      </As>
      {lead && <p className="mt-4 text-[1.05rem] text-harbor sm:text-lg">{lead}</p>}
    </div>
  );
}

/** Stands in for a real photo. The label says what photo goes there. */
export function PhotoPlaceholder({ label, className = "", tone = "dune" }: { label: string; className?: string; tone?: "dune" | "navy" }) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={`photo-placeholder relative flex items-end overflow-hidden rounded-[var(--radius-card)] ${tone === "navy" ? "bg-navy" : ""} ${className}`}
    >
      <div className="m-3 flex items-start gap-2 rounded-lg bg-shell/90 px-3 py-2 text-[0.8rem] leading-snug text-harbor">
        <svg viewBox="0 0 24 24" className="mt-0.5 size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M4 8h3l1.5-2h7L17 8h3v11H4z" strokeLinejoin="round" />
          <circle cx="12" cy="13" r="3.2" />
        </svg>
        <span>
          <span className="font-semibold">Photo:</span> {label}
        </span>
      </div>
    </div>
  );
}

export function Note({ children, className = "", tone = "plain" }: { children: ReactNode; className?: string; tone?: "plain" | "warn" }) {
  return (
    <div
      className={`flex gap-3 rounded-xl border px-4 py-3 text-sm leading-relaxed ${
        tone === "warn" ? "border-[#e5c9a6] bg-[#fbf1e3] text-[#6b3f17]" : "border-driftwood bg-shell text-harbor"
      } ${className}`}
    >
      <svg viewBox="0 0 24 24" className="mt-0.5 size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 11v5.5M12 7.8v.2" strokeLinecap="round" />
      </svg>
      <div>{children}</div>
    </div>
  );
}
