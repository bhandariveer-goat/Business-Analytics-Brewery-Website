"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Crest } from "@/components/brand/Crest";
import { BagIcon, CloseIcon, MenuIcon, UserIcon } from "@/components/ui/icons";
import { countItems, useCart } from "@/lib/cart";
import { CURRENT_SEASON, CURRENT_SEASONAL, CURRENT_SEASONALS, SEASONS } from "@/data/beers";
import { NAV } from "./nav";

function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span className={`font-serif ${compact ? "text-[1.05rem]" : "text-[1.2rem]"} tracking-[-0.01em] text-navy`}>Same Table</span>
      <span className="mt-1 text-[0.62rem] font-semibold tracking-[0.24em] text-slate">BREWING CO. · MYRTLE BEACH</span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const { lines } = useCart();
  const count = countItems(lines);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close the menu if this layout is ever hidden.
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    document.documentElement.dataset.menuOpen = "true";
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const items = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a, button"));
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      delete document.documentElement.dataset.menuOpen;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <div className="bg-navy text-shell on-navy">
        <div className="mx-auto flex max-w-[1200px] items-center justify-center gap-2 px-5 py-2 text-center text-[0.82rem] sm:px-8">
          <span className="size-2 shrink-0 rounded-full" style={{ background: CURRENT_SEASONAL.colors.band }} aria-hidden="true" />
          <span>
            {SEASONS[CURRENT_SEASON].label} {CURRENT_SEASONALS.length > 1 ? "seasonals" : "seasonal"}: {CURRENT_SEASONALS.map((b) => b.name).join(" and ")} {CURRENT_SEASONALS.length > 1 ? "are" : "is"} out now.{" "}
            <Link href={CURRENT_SEASONALS.length > 1 ? "/beers" : `/beers/${CURRENT_SEASONAL.slug}`} className="font-semibold underline underline-offset-2">
              {CURRENT_SEASONALS.length > 1 ? "See the beers" : "See the beer"}
            </Link>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-driftwood bg-sand">
        <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[76px]">
          <Link href="/" className="flex items-center gap-3 rounded-md" aria-label="Same Table Brewing Co. Myrtle Beach, home">
            <Crest variant="compact" className="size-10 lg:size-11" title="" />
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`relative rounded-md px-3 py-2 text-[0.95rem] font-medium transition-colors hover:text-navy ${
                      isActive(item.href) ? "text-navy after:absolute after:inset-x-3 after:-bottom-[3px] after:h-[2px] after:bg-navy" : "text-harbor"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/find-beer"
              className="hidden min-h-10 items-center rounded-[var(--radius-btn)] border border-navy px-4 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-shell sm:inline-flex"
            >
              Find Beer
            </Link>
            <Link href="/account" className="grid size-11 place-items-center rounded-lg text-navy hover:bg-dune" aria-label="My Membership">
              <UserIcon className="size-[22px]" />
            </Link>
            <Link href="/cart" className="relative grid size-11 place-items-center rounded-lg text-navy hover:bg-dune" aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
              <BagIcon className="size-[22px]" />
              {count > 0 && (
                <span className="absolute right-0.5 top-0.5 grid min-w-5 place-items-center rounded-full bg-navy px-1 text-[0.7rem] font-semibold leading-5 text-shell" aria-hidden="true">
                  {count}
                </span>
              )}
            </Link>
            <button
              ref={buttonRef}
              type="button"
              className="grid size-11 place-items-center rounded-lg text-navy hover:bg-dune lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <MenuIcon className="size-6" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div id="mobile-menu" ref={menuRef} role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 flex flex-col bg-sand lg:hidden">
          <div className="flex h-[68px] items-center justify-between border-b border-driftwood px-5">
            <Link href="/" onNavigate={() => setOpen(false)} className="flex items-center gap-3 rounded-md">
              <Crest variant="compact" className="size-10" title="" />
              <Wordmark compact />
            </Link>
            <button type="button" className="grid size-11 place-items-center rounded-lg text-navy hover:bg-dune" onClick={() => { setOpen(false); buttonRef.current?.focus(); }}>
              <CloseIcon className="size-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Main" className="flex-1 overflow-y-auto px-5 pb-8 pt-4">
            <ul>
              {NAV.map((item) => (
                <li key={item.href} className="border-b border-driftwood/70">
                  <Link
                    href={item.href}
                    onNavigate={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="flex min-h-15 items-center justify-between font-serif text-[1.7rem] text-navy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid gap-3">
              <Link href="/find-beer" onNavigate={() => setOpen(false)} className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-btn)] border border-navy font-semibold text-navy">
                Find Beer near you
              </Link>
              <Link href="/account" onNavigate={() => setOpen(false)} className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-btn)] bg-navy font-semibold text-shell">
                My Membership
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
