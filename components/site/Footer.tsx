import Link from "next/link";
import { Crest } from "@/components/brand/Crest";
import { SITE, fullAddress } from "@/data/site";

const groups = [
  {
    title: "Beer",
    links: [
      { href: "/beers", label: "Our Beers" },
      { href: "/shop", label: "Shop" },
      { href: "/shop/mix-six", label: "Build a Mix Six" },
      { href: "/find-beer", label: "Find Our Beer" },
    ],
  },
  {
    title: "Members",
    links: [
      { href: "/memberships", label: "Six-Pack Club" },
      { href: "/wholesale", label: "Trade Program" },
      { href: "/account", label: "My Membership" },
    ],
  },
  {
    title: "Brewery",
    links: [
      { href: "/visit", label: "Visit the Garden" },
      { href: "/about", label: "Our Story" },
      { href: "/about#farms", label: "Farm Partners" },
      { href: "/wholesale", label: "For Bars & Restaurants" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-navy mt-auto bg-navy text-[#d7deE8]">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.2fr_2fr] lg:py-20">
        <div>
          <Crest className="size-32" color="#FBF8F1" background="#13294B" title="Myrtle Beach Brewing Co. crest" />
          <p className="mt-6 max-w-[320px] text-[0.95rem] leading-relaxed">
            A brewery and beer garden a few blocks from the ocean. Kids welcome, dogs on leashes welcome, sandy feet welcome.
          </p>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="eyebrow text-[#9fb0c6]">Visit</h2>
            <address className="mt-4 not-italic leading-relaxed">
              {fullAddress()}
              <br />
              <a href={`tel:${SITE.phone.replace(/\D/g, "")}`} className="underline-offset-2 hover:underline">
                {SITE.phone}
              </a>
            </address>
            <ul className="mt-4 space-y-1 text-[0.92rem]">
              {SITE.hours.map((h) => (
                <li key={h.days}>
                  <span className="text-shell">{h.days}</span>
                  <br />
                  {h.open} to {h.close}
                </li>
              ))}
            </ul>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h2 className="eyebrow text-[#9fb0c6]">{g.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-shell underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-5 py-6 text-[0.82rem] leading-relaxed text-[#aebbd0] sm:px-8 lg:flex-row lg:justify-between">
          <p>Please drink responsibly. You must be 21 or older to buy beer. © {SITE.established} {SITE.name}</p>
          <p>School business-plan project. The shop, checkout and memberships are demonstrations: nothing is sold, shipped or charged.</p>
        </div>
      </div>
    </footer>
  );
}
