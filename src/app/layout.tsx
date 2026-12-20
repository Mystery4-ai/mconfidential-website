import type { Metadata } from "next";
import { Besley, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const besley = Besley({
  variable: "--font-serif",
  subsets: ["latin"],
  // 400 covers every font-serif usage that doesn't ask for a weight (mostly
  // smaller labels/stats, not actual headings) with a real loaded face
  // instead of the browser faking bold from a face that isn't there; 700 is
  // what h1-h4 and card titles use for genuine boldness.
  weight: ["400", "700"],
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
      className={`${besley.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal font-sans">
        {children}
      </body>
    </html>
  );
}
