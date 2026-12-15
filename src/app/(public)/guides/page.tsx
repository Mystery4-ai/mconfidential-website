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
    excerpt: "Les grandes étapes d’un achat immobilier, du compromis à la signature chez le notaire.",
  },
  {
    href: "/guides/vendre-au-maroc",
    title: "Vendre un bien immobilier au Maroc",
    excerpt: "Estimation, mise en valeur, négociation : les étapes clés pour une vente réussie.",
  },
  {
    href: "/guides/louer-au-maroc",
    title: "Louer un bien immobilier au Maroc",
    excerpt: "Ce qu’il faut savoir avant de signer un bail, côté locataire comme côté propriétaire.",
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

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
      </Container>
    </>
  );
}
