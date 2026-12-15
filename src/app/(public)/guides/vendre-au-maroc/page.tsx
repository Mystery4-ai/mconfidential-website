import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { jsonLdScript } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

export const metadata: Metadata = {
  title: "Vendre un bien immobilier au Maroc",
  description:
    "Estimation, mise en valeur, négociation et signature : les étapes clés pour vendre un bien immobilier au Maroc dans de bonnes conditions.",
  alternates: { canonical: "/guides/vendre-au-maroc" },
};

const breadcrumbItems = [
  { label: "Accueil", href: "/" },
  { label: "Guides", href: "/guides" },
  { label: "Vendre au Maroc" },
];

export default function SellingGuidePage() {
  return (
    <Container className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(breadcrumbItems, SITE_URL)) }}
      />
      <div className="mx-auto max-w-2xl">
        <Breadcrumbs items={breadcrumbItems} />
        <h1 className="mt-4 font-serif text-3xl">Vendre un bien immobilier au Maroc</h1>

        <div className="mt-8 space-y-6 leading-relaxed text-charcoal-soft">
          <p>
            Une vente réussie se prépare avant la première visite. Voici les étapes qui
            structurent généralement une mise en vente, de l’estimation à la signature.
          </p>

          <div>
            <h2 className="font-serif text-xl text-charcoal">1. Estimer le bien avec justesse</h2>
            <p className="mt-2">
              Un prix cohérent avec le marché local attire des acquéreurs sérieux et limite le
              risque de négociation à la baisse. Une estimation s’appuie sur l’emplacement, la
              superficie, l’état général et les transactions récentes du secteur.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-charcoal">2. Mettre le bien en valeur</h2>
            <p className="mt-2">
              Des photos soignées, une description précise et, si besoin, un home staging léger
              permettent de révéler le potentiel du bien et de se démarquer dans une recherche en
              ligne.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-charcoal">3. Qualifier les acquéreurs</h2>
            <p className="mt-2">
              Organiser des visites ciblées avec des acquéreurs réellement en capacité d’acheter —
              budget vérifié, financement anticipé — évite les visites sans suite et protège la
              confidentialité de la transaction.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-charcoal">4. Négocier l’offre</h2>
            <p className="mt-2">
              Une offre d’achat ouvre la négociation sur le prix et les conditions (délai, meubles
              inclus, etc.). Un accompagnement professionnel permet de défendre la valeur du bien
              sans compromettre la relation avec l’acquéreur.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl text-charcoal">5. Compromis et signature</h2>
            <p className="mt-2">
              Une fois l’accord trouvé, le notaire vérifie la situation juridique du bien (titre
              foncier, absence d’hypothèques ou de litiges) avant la signature définitive et le
              transfert de propriété.
            </p>
          </div>

          <p className="text-sm italic">
            Ce guide présente les grandes lignes du processus à titre indicatif. Les démarches,
            frais et délais précis dépendent de chaque situation : votre consultant
            M. Confidential et votre notaire sont les mieux placés pour vous accompagner dans le
            détail.
          </p>
        </div>

        <div className="mt-10">
          <LinkButton href="/estimation">Demander une estimation</LinkButton>
        </div>
      </div>
    </Container>
  );
}
