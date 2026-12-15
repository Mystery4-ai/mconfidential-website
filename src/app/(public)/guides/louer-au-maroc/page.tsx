import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { jsonLdScript, faqJsonLd } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

export const metadata: Metadata = {
  title: "Louer un bien immobilier au Maroc : le guide complet",
  description:
    "Guide complet pour louer ou mettre en location un bien au Maroc : dossier locataire, bail, dépôt de garantie, charges, meublé ou vide, renouvellement et résiliation.",
  alternates: { canonical: "/guides/louer-au-maroc" },
};

const breadcrumbItems = [
  { label: "Accueil", href: "/" },
  { label: "Guides", href: "/guides" },
  { label: "Louer au Maroc" },
];

const toc = [
  { id: "locataire", label: "1. Pour le locataire" },
  { id: "proprietaire", label: "2. Pour le propriétaire" },
  { id: "meuble", label: "3. Location meublée ou vide" },
  { id: "bail", label: "4. Le bail" },
  { id: "depot", label: "5. Le dépôt de garantie" },
  { id: "charges", label: "6. Les charges locatives" },
  { id: "fin", label: "7. Renouvellement et résiliation" },
];

const faqs = [
  {
    question: "Quel dépôt de garantie est généralement demandé au Maroc ?",
    answer:
      "Le montant est librement négocié entre les parties et précisé dans le bail — souvent exprimé en nombre de mois de loyer. Il doit être restitué après l’état des lieux de sortie, déduction faite d’éventuels manquements constatés.",
  },
  {
    question: "Qui paie les charges de copropriété, le locataire ou le propriétaire ?",
    answer:
      "Le bail doit préciser la répartition : les charges courantes (entretien, gardiennage) sont souvent à la charge du locataire, tandis que les grosses réparations restent généralement au propriétaire. Cette répartition doit toujours être écrite noir sur blanc dans le contrat.",
  },
  {
    question: "Puis-je mettre fin au bail avant son terme ?",
    answer:
      "Le contrat de location précise les conditions de résiliation anticipée (préavis, pénalités éventuelles) pour chaque partie. Les relire attentivement avant signature évite les mauvaises surprises en cours de bail.",
  },
  {
    question: "Faut-il un garant pour louer au Maroc ?",
    answer:
      "Ce n’est pas systématique : cela dépend du profil du locataire et des exigences du propriétaire. Un dossier complet (revenus, pièce d’identité) suffit souvent, un garant ou une caution renforçant le dossier si besoin.",
  },
];

export default function RentingGuidePage() {
  return (
    <Container className="py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(breadcrumbItems, SITE_URL)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(faqs)) }}
      />
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={breadcrumbItems} />
        <h1 className="mt-4 font-serif text-3xl">Louer un bien immobilier au Maroc</h1>
        <p className="mt-3 text-charcoal-soft">
          Le guide complet pour louer ou mettre en location un bien au Maroc, que vous soyez
          locataire à la recherche d’un bien ou propriétaire souhaitant louer sereinement.
        </p>

        <nav aria-label="Sommaire" className="mt-8 border border-border bg-ivory-dim p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-charcoal-soft">Sommaire</p>
          <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {toc.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-charcoal-soft hover:text-charcoal hover:underline">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-10 space-y-10 leading-relaxed text-charcoal-soft">
          <div id="locataire">
            <h2 className="font-serif text-xl text-charcoal">1. Pour le locataire</h2>
            <p className="mt-2">
              Un dossier de location comprend généralement une pièce d’identité, un justificatif
              de revenus et parfois une caution ou un garant selon le profil. Préparer ces
              éléments en amont accélère le traitement de votre candidature.
            </p>
            <p className="mt-2">
              Avant la signature du bail, il est recommandé de vérifier l’état des lieux, les
              équipements inclus, et les conditions de renouvellement ou de résiliation prévues
              au contrat.
            </p>
          </div>

          <div id="proprietaire">
            <h2 className="font-serif text-xl text-charcoal">2. Pour le propriétaire</h2>
            <p className="mt-2">
              Une présentation soignée du bien (photos, description précise, disponibilité claire)
              facilite une mise en location rapide auprès de locataires qualifiés.
            </p>
            <p className="mt-2">
              Vérifier la solvabilité du candidat (justificatifs de revenus, situation
              professionnelle) avant signature limite le risque d’impayés en cours de bail.
            </p>
          </div>

          <div id="meuble">
            <h2 className="font-serif text-xl text-charcoal">3. Location meublée ou vide</h2>
            <p className="mt-2">
              Une location meublée se loue généralement plus cher et attire une clientèle
              différente — expatriés, séjours temporaires — qu’une location vide, davantage
              recherchée pour une installation durable. Le bail doit lister précisément les
              équipements fournis en cas de location meublée, pour éviter tout litige à la sortie.
            </p>
          </div>

          <div id="bail">
            <h2 className="font-serif text-xl text-charcoal">4. Le bail</h2>
            <p className="mt-2">
              Le contrat de location précise la durée, le loyer, les charges, et les obligations
              respectives des deux parties. Il est conseillé de le faire relire attentivement
              avant signature.
            </p>
          </div>

          <div id="depot">
            <h2 className="font-serif text-xl text-charcoal">5. Le dépôt de garantie</h2>
            <p className="mt-2">
              Un dépôt de garantie est généralement demandé à la signature, destiné à couvrir
              d’éventuels manquements constatés à la sortie des lieux (dégradations, loyers
              impayés). Son montant et ses conditions de restitution doivent figurer clairement
              dans le bail.
            </p>
          </div>

          <div id="charges">
            <h2 className="font-serif text-xl text-charcoal">6. Les charges locatives</h2>
            <p className="mt-2">
              En copropriété, le bail doit préciser qui règle quoi : charges courantes
              (gardiennage, entretien des parties communes) côté locataire le plus souvent, grosses
              réparations et charges exceptionnelles côté propriétaire. Une répartition écrite
              évite les désaccords en cours de location.
            </p>
          </div>

          <div id="fin">
            <h2 className="font-serif text-xl text-charcoal">7. Renouvellement et résiliation</h2>
            <p className="mt-2">
              À l’approche du terme, le bail précise les conditions de renouvellement (tacite ou
              non) et le préavis à respecter pour y mettre fin, côté locataire comme côté
              propriétaire. Ces clauses méritent d’être relues avant la signature initiale, pas
              seulement au moment de partir.
            </p>
          </div>

          <p className="text-sm italic">
            Ce guide présente des repères généraux et ne constitue pas un conseil juridique. Pour
            toute question spécifique à votre situation, votre consultant M. Confidential vous
            accompagne dans les démarches.
          </p>

          <div className="border-t border-border pt-10">
            <h2 className="font-serif text-xl text-charcoal">Questions fréquentes</h2>
            <dl className="mt-6 space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-medium text-charcoal">{faq.question}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <LinkButton href="/biens?transaction=RENT">Voir les biens à louer</LinkButton>
          <LinkButton href="/contact" variant="secondary">
            Parler à un consultant
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}
