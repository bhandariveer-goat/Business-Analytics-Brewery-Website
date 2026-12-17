import type { Metadata, Viewport } from "next";
import { Figtree, Young_Serif } from "next/font/google";
import { CanDefs } from "@/components/can/CanDefs";
import { AgeGate } from "@/components/site/AgeGate";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { RevealOnScroll } from "@/components/site/Reveal";
import "./globals.css";

const serif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
});

const sans = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Same Table Brewing Co. Myrtle Beach | Beer garden and brewery",
    template: "%s | Same Table Brewing Co.",
  },
  description:
    "Same Table Brewing Co. in Myrtle Beach, South Carolina: a beer garden built for every age, Carolina food, and seasonal beer brewed with Carolina grain and fruit from small regional farms.",
};

export const viewport: Viewport = {
  themeColor: "#F7F2E8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-dvh flex flex-col bg-sand text-navy">
        <CanDefs />
        <a
          href="#main"
          className="sr-only z-[60] rounded-md bg-navy px-4 py-3 font-semibold text-shell focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <AgeGate />
        <RevealOnScroll />
      </body>
    </html>
  );
}
