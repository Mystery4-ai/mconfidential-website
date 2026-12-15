import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { jsonLdScript } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

export const metadata: Metadata = {
  title: "Guides immobilier au Maroc",
  description:
    "Guides pratiques pour acheter, vendre ou louer un bien immobilier au Maroc : étapes, démarches et repères, par M. Confidential.",
  alternates: { canonical: "/guides" },
};

const guides = [
  {
    href: "/guides/acheter-au-maroc",
    title: "Acheter un bien immobilier au Maroc",
    excerpt: "Le guide complet : marché, non-résidents, financement, frais, documents et signature.",
  },
  {
    href: "/guides/vendre-au-maroc",
    title: "Vendre un bien immobilier au Maroc",
    excerpt: "Estimation, dossier de vente, mise en valeur, négociation et fiscalité.",
  },
  {
    href: "/guides/louer-au-maroc",
    title: "Louer un bien immobilier au Maroc",
    excerpt: "Dossier locataire, bail, dépôt de garantie, charges, meublé ou vide.",
  },
];

const lifestyleGuides = [
  {
    href: "/guides/ou-vivre-a-casablanca",
    title: "Où vivre à Casablanca",
    excerpt: "Le guide des quartiers par profil : familles, jeunes actifs, bord de mer, affaires.",
  },
];

export default function GuidesPage() {
  const breadcrumbItems = [{ label: "Accueil", href: "/" }, { label: "Guides" }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(breadcrumbItems, SITE_URL)) }}
      />

      <Container className="py-16">
        <Breadcrumbs items={breadcrumbItems} />

        <h1 className="mt-4 font-serif text-3xl">Guides immobilier au Maroc</h1>
        <p className="mt-3 max-w-2xl text-charcoal-soft">
          Acheter, vendre ou louer un bien implique des démarches précises, parfois méconnues des
          non-résidents comme des primo-accédants. Nos guides posent les repères essentiels ;
          votre consultant M. Confidential les adapte ensuite à votre situation.
        </p>

        <p className="mt-10 text-xs font-medium uppercase tracking-wide text-charcoal-soft">
          Démarches
        </p>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="block border border-border p-6 transition-colors hover:border-charcoal"
            >
              <p className="font-serif text-xl">{g.title}</p>
              <p className="mt-2 text-sm text-charcoal-soft">{g.excerpt}</p>
            </Link>
          ))}
        </div>

        <p className="mt-12 text-xs font-medium uppercase tracking-wide text-charcoal-soft">
          Vivre au Maroc
        </p>
        <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lifestyleGuides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="block border border-border p-6 transition-colors hover:border-charcoal"
            >
              <p className="font-serif text-xl">{g.title}</p>
              <p className="mt-2 text-sm text-charcoal-soft">{g.excerpt}</p>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}
