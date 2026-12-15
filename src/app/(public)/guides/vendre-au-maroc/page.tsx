import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { jsonLdScript, faqJsonLd } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

export const metadata: Metadata = {
  title: "Vendre un bien immobilier au Maroc : le guide complet",
  description:
    "Guide complet pour vendre un bien immobilier au Maroc : estimation, dossier de vente, mise en valeur, négociation, fiscalité et signature chez le notaire.",
  alternates: { canonical: "/guides/vendre-au-maroc" },
};

const breadcrumbItems = [
  { label: "Accueil", href: "/" },
  { label: "Guides", href: "/guides" },
  { label: "Vendre au Maroc" },
];

const toc = [
  { id: "estimer", label: "1. Estimer le bien avec justesse" },
  { id: "dossier", label: "2. Préparer le dossier de vente" },
  { id: "valoriser", label: "3. Mettre le bien en valeur" },
  { id: "canal", label: "4. Vendre seul ou accompagné" },
  { id: "qualifier", label: "5. Qualifier les acquéreurs" },
  { id: "negocier", label: "6. Négocier l’offre" },
  { id: "fiscalite", label: "7. Fiscalité de la vente" },
  { id: "signature", label: "8. Compromis et signature" },
];

const faqs = [
  {
    question: "Combien coûte la vente d’un bien immobilier au Maroc ?",
    answer:
      "Le vendeur supporte généralement des frais limités (par exemple le solde d’un crédit en cours ou le quitus fiscal), les frais de notaire et d’enregistrement étant habituellement à la charge de l’acquéreur — la répartition exacte reste négociable et à confirmer avec votre notaire.",
  },
  {
    question: "Dois-je payer un impôt sur la plus-value immobilière ?",
    answer:
      "Une plus-value réalisée lors de la vente peut être soumise à taxation, avec des cas d’exonération possibles (résidence principale, par exemple) selon votre situation. Un professionnel (notaire ou conseiller fiscal) confirme votre cas précis avant la vente.",
  },
  {
    question: "Puis-je vendre à distance si je ne réside pas au Maroc ?",
    answer:
      "Oui. Une procuration notariée permet de mandater une personne de confiance, ou votre consultant M. Confidential, pour gérer les visites et signer en votre nom.",
  },
  {
    question: "Combien de temps faut-il pour vendre un bien au Maroc ?",
    answer:
      "Le délai dépend fortement du prix affiché, de l’emplacement et de l’état du bien. Une estimation réaliste dès le départ réduit généralement le temps de mise en vente par rapport à un prix surévalué.",
  },
];

export default function SellingGuidePage() {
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
        <h1 className="mt-4 font-serif text-3xl">Vendre un bien immobilier au Maroc</h1>
        <p className="mt-3 text-charcoal-soft">
          Le guide complet pour vendre un bien immobilier au Maroc dans de bonnes conditions, de
          l’estimation à la signature — y compris à distance si vous résidez à l’étranger.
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
          <div id="estimer">
            <h2 className="font-serif text-xl text-charcoal">1. Estimer le bien avec justesse</h2>
            <p className="mt-2">
              Un prix cohérent avec le marché local attire des acquéreurs sérieux et limite le
              risque de négociation à la baisse. Une estimation s’appuie sur l’emplacement, la
              superficie, l’état général et les transactions récentes du secteur.
            </p>
            <p className="mt-2">
              Un prix surévalué au départ a souvent l’effet inverse de celui recherché : le bien
              s’installe dans la durée sur le marché, ce qui peut éveiller la méfiance des
              acquéreurs plutôt que de préserver sa valeur.
            </p>
          </div>

          <div id="dossier">
            <h2 className="font-serif text-xl text-charcoal">2. Préparer le dossier de vente</h2>
            <p className="mt-2">
              Réunir en amont le titre foncier (ou les documents de propriété), le dernier avis de
              taxe d’habitation, et, en copropriété, les documents du syndic (procès-verbaux,
              charges à jour) accélère considérablement la suite du processus et rassure
              l’acquéreur dès les premiers échanges.
            </p>
          </div>

          <div id="valoriser">
            <h2 className="font-serif text-xl text-charcoal">3. Mettre le bien en valeur</h2>
            <p className="mt-2">
              Des photos soignées, une description précise et, si besoin, un home staging léger
              permettent de révéler le potentiel du bien et de se démarquer dans une recherche en
              ligne.
            </p>
          </div>

          <div id="canal">
            <h2 className="font-serif text-xl text-charcoal">4. Vendre seul ou accompagné</h2>
            <p className="mt-2">
              Vendre seul laisse la main sur chaque échange, mais demande du temps : filtrer les
              visites, gérer la négociation, coordonner le notaire. Un accompagnement professionnel
              qualifie les acquéreurs en amont, préserve la confidentialité de la transaction et
              défend la valeur du bien dans la négociation.
            </p>
          </div>

          <div id="qualifier">
            <h2 className="font-serif text-xl text-charcoal">5. Qualifier les acquéreurs</h2>
            <p className="mt-2">
              Organiser des visites ciblées avec des acquéreurs réellement en capacité d’acheter —
              budget vérifié, financement anticipé — évite les visites sans suite et protège la
              confidentialité de la transaction.
            </p>
          </div>

          <div id="negocier">
            <h2 className="font-serif text-xl text-charcoal">6. Négocier l’offre</h2>
            <p className="mt-2">
              Une offre d’achat ouvre la négociation sur le prix et les conditions (délai, meubles
              inclus, etc.). Un accompagnement professionnel permet de défendre la valeur du bien
              sans compromettre la relation avec l’acquéreur.
            </p>
          </div>

          <div id="fiscalite">
            <h2 className="font-serif text-xl text-charcoal">7. Fiscalité de la vente</h2>
            <p className="mt-2">
              Une vente peut être soumise à une taxation sur la plus-value réalisée, avec des cas
              d’exonération selon la nature du bien et votre situation (résidence principale,
              notamment). Ce point mérite d’être clarifié avec votre notaire ou un conseiller fiscal
              avant de fixer votre prix de vente net souhaité.
            </p>
          </div>

          <div id="signature">
            <h2 className="font-serif text-xl text-charcoal">8. Compromis et signature</h2>
            <p className="mt-2">
              Une fois l’accord trouvé, le notaire vérifie la situation juridique du bien (titre
              foncier, absence d’hypothèques ou de litiges) avant la signature définitive et le
              transfert de propriété.
            </p>
          </div>

          <p className="text-sm italic">
            Ce guide présente les grandes lignes du processus à titre indicatif et ne constitue pas
            un conseil juridique, fiscal ou financier. Les démarches, frais et délais précis
            dépendent de chaque situation : votre consultant M. Confidential et votre notaire sont
            les mieux placés pour vous accompagner dans le détail.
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
          <LinkButton href="/estimation">Demander une estimation</LinkButton>
          <LinkButton href="/contact" variant="secondary">
            Parler à un consultant
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}
