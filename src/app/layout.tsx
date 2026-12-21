import type { Metadata } from "next";
import { Gloock, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Gloock only ships one weight (400) — its letterforms are drawn chunky/bold
// by design, so unlike Besley there's no separate bold face to ask for (and
// no point faking one: a font-weight:700 on a single-weight family just
// triggers the browser's synthetic/faux bold, which looks worse than the
// real 400 glyphs).
const gloock = Gloock({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "M. Confidential — Agence immobilière à Casablanca & Dar Bouazza",
    template: "%s | M. Confidential",
  },
  description:
    "M. Confidential, agence immobilière premium à Casablanca et Dar Bouazza : achat, vente, location et gestion sur mesure de biens haut de gamme",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "M. Confidential",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${gloock.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        {children}
      </body>
    </html>
  );
}
