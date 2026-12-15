import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { jsonLdScript, faqJsonLd } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

export const metadata: Metadata = {
  title: "Acheter un bien immobilier au Maroc : le guide complet",
  description:
    "Guide complet pour acheter un bien immobilier au Maroc : marché, visite, acheteurs non-résidents et étrangers, financement, frais, documents et signature chez le notaire.",
  alternates: { canonical: "/guides/acheter-au-maroc" },
};

const breadcrumbItems = [
  { label: "Accueil", href: "/" },
  { label: "Guides", href: "/guides" },
  { label: "Acheter au Maroc" },
];

const toc = [
  { id: "projet", label: "1. Définir son projet" },
  { id: "marche", label: "2. Comprendre le marché marocain" },
  { id: "visite", label: "3. Visiter et comparer" },
  { id: "non-residents", label: "4. Acheteurs non-résidents et étrangers" },
  { id: "offre", label: "5. Faire une offre" },
  { id: "financement", label: "6. Financement" },
  { id: "frais", label: "7. Frais et taxes à l’achat" },
  { id: "documents", label: "8. Documents à réunir" },
  { id: "compromis", label: "9. Compromis de vente" },
  { id: "signature", label: "10. Signature chez le notaire" },
  { id: "apres", label: "11. Après la signature" },
];

const faqs = [
  {
    question: "Un étranger peut-il acheter un bien immobilier au Maroc ?",
    answer:
      "Oui, les étrangers peuvent acquérir la plupart des biens immobiliers au Maroc (appartements, villas, terrains urbains). Les terres agricoles font l’objet d’un régime particulier. Votre notaire vérifie la nature exacte du bien avant toute transaction.",
  },
  {
    question: "Dois-je être présent au Maroc pour signer l’achat ?",
    answer:
      "Non, pas nécessairement. Une procuration notariée permet de mandater une personne de confiance (ou votre consultant M. Confidential) pour signer en votre nom, ce qui facilite les acquisitions à distance pour les non-résidents.",
  },
  {
    question: "Combien de temps dure un achat immobilier au Maroc ?",
    answer:
      "Un délai de quelques semaines à deux ou trois mois est courant entre l’offre acceptée et la signature définitive, selon qu’un financement bancaire est nécessaire et la rapidité d’obtention des documents.",
  },
  {
    question: "Quels frais s’ajoutent au prix d’achat ?",
    answer:
      "Des frais de notaire, droits d’enregistrement et frais de conservation foncière s’ajoutent au prix de vente. Leur montant exact dépend du bien et de la situation : votre notaire vous communique un devis précis avant la signature.",
  },
  {
    question: "Puis-je obtenir un crédit immobilier au Maroc en tant que MRE ?",
    answer:
      "Plusieurs banques marocaines proposent des offres de financement dédiées aux Marocains résidant à l’étranger, avec des conditions et un apport personnel spécifiques. Un accord de principe obtenu tôt sécurise les délais de la transaction.",
  },
];

export default function BuyingGuidePage() {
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
        <h1 className="mt-4 font-serif text-3xl">Acheter un bien immobilier au Maroc</h1>
        <p className="mt-3 text-charcoal-soft">
          Le guide complet pour mener à bien un achat immobilier au Maroc, que vous soyez résident,
          Marocain du monde (MRE) ou acheteur étranger : marché, visite, financement, frais et
          étapes chez le notaire.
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
          <div id="projet">
            <h2 className="font-serif text-xl text-charcoal">1. Définir son projet</h2>
            <p className="mt-2">
              Budget, localisation, type de bien, usage (résidence principale, secondaire ou
              investissement locatif) : clarifier ces critères en amont permet de cibler une
              recherche efficace et d’échanger plus précisément avec votre consultant.
            </p>
            <p className="mt-2">
              Pensez le budget au sens large : au prix d’achat s’ajoutent les frais de notaire et
              d’enregistrement (voir plus bas), d’éventuels travaux, et les charges récurrentes
              (copropriété, taxe d’habitation, assurance).
            </p>
          </div>

          <div id="marche">
            <h2 className="font-serif text-xl text-charcoal">2. Comprendre le marché marocain</h2>
            <p className="mt-2">
              Les dynamiques varient fortement d’une ville à l’autre : Casablanca, capitale
              économique, concentre une demande résidentielle et locative dense ; Marrakech
              conjugue marché résidentiel et investissement locatif touristique ; Dar Bouazza attire
              surtout une clientèle en quête de villas avec piscine en bord de littoral.
            </p>
            <p className="mt-2">
              Un point de vigilance essentiel : la nature du titre de propriété. Un bien
              immatriculé (titre foncier) offre une sécurité juridique supérieure à un bien non
              immatriculé (moulkia) — votre notaire vérifie systématiquement ce point avant toute
              transaction.
            </p>
          </div>

          <div id="visite">
            <h2 className="font-serif text-xl text-charcoal">3. Visiter et comparer</h2>
            <p className="mt-2">
              Au-delà du coup de cœur, il est utile de comparer plusieurs biens similaires pour
              évaluer la cohérence du prix demandé avec l’état du bien, son emplacement et le
              marché local.
            </p>
            <p className="mt-2">
              Pendant la visite, portez attention à l’état général (toiture, plomberie,
              installation électrique), à l’orientation et à la luminosité, aux nuisances
              éventuelles, et — en copropriété — au montant des charges et à la santé financière du
              syndic.
            </p>
          </div>

          <div id="non-residents">
            <h2 className="font-serif text-xl text-charcoal">4. Acheteurs non-résidents et étrangers</h2>
            <p className="mt-2">
              Une part importante de nos clients achète depuis l’étranger. Les étrangers peuvent
              acquérir la plupart des biens urbains au Maroc (les terres agricoles suivent un régime
              particulier). L’ouverture d’un compte bancaire marocain facilite le paiement et les
              démarches, sans toujours être strictement indispensable.
            </p>
            <p className="mt-2">
              Une procuration notariée permet de ne pas être physiquement présent à chaque étape :
              elle mandate une personne de confiance, ou votre consultant M. Confidential, pour agir
              en votre nom — pratique pour organiser des visites et signer à distance.
            </p>
          </div>

          <div id="offre">
            <h2 className="font-serif text-xl text-charcoal">5. Faire une offre</h2>
            <p className="mt-2">
              Une fois le bien choisi, une offre d’achat est généralement formulée, parfois assortie
              d’un délai de validité. Si elle est acceptée par le vendeur, les deux parties
              s’accordent sur les conditions de la transaction (prix, délai, éléments inclus).
            </p>
          </div>

          <div id="financement">
            <h2 className="font-serif text-xl text-charcoal">6. Financement</h2>
            <p className="mt-2">
              Si l’acquisition nécessite un financement bancaire, il est recommandé d’obtenir un
              accord de principe le plus tôt possible, afin de sécuriser les délais de la
              transaction. La banque demande généralement un apport personnel et un dossier de
              revenus complet.
            </p>
            <p className="mt-2">
              Plusieurs banques marocaines proposent des offres dédiées aux Marocains résidant à
              l’étranger (MRE), avec des conditions spécifiques. Votre consultant peut vous orienter
              vers les interlocuteurs pertinents.
            </p>
          </div>

          <div id="frais">
            <h2 className="font-serif text-xl text-charcoal">7. Frais et taxes à l’achat</h2>
            <p className="mt-2">
              Au prix de vente s’ajoutent des frais de notaire, des droits d’enregistrement et des
              frais de conservation foncière. Leur montant dépend de la nature du bien, de son prix
              et de la situation de l’acquéreur : votre notaire établit un devis précis avant la
              signature, à demander systématiquement en amont pour éviter toute surprise budgétaire.
            </p>
          </div>

          <div id="documents">
            <h2 className="font-serif text-xl text-charcoal">8. Documents à réunir</h2>
            <p className="mt-2">
              Un dossier type comprend une pièce d’identité (CIN ou passeport), un justificatif de
              domicile, un RIB et, en cas de financement, des justificatifs de revenus. Pour les
              MRE, un justificatif de résidence à l’étranger est généralement demandé par la banque.
              Préparer ces pièces en amont accélère chaque étape.
            </p>
          </div>

          <div id="compromis">
            <h2 className="font-serif text-xl text-charcoal">9. Compromis de vente</h2>
            <p className="mt-2">
              Le compromis (ou avant-contrat) fixe les conditions définitives de la vente : prix,
              délai, conditions suspensives (obtention d’un crédit, par exemple). Il engage les deux
              parties et prépare la signature définitive chez le notaire.
            </p>
          </div>

          <div id="signature">
            <h2 className="font-serif text-xl text-charcoal">10. Signature chez le notaire</h2>
            <p className="mt-2">
              La vente d’un bien immobilier au Maroc est formalisée par un acte notarié. Le notaire
              vérifie la situation juridique du bien (titre foncier, absence d’hypothèques ou de
              litiges), encaisse les fonds et procède à l’enregistrement de la propriété au nom de
              l’acquéreur.
            </p>
          </div>

          <div id="apres">
            <h2 className="font-serif text-xl text-charcoal">11. Après la signature</h2>
            <p className="mt-2">
              Une fois propriétaire, pensez au transfert des compteurs (eau, électricité), à la
              souscription d’une assurance habitation, et à la déclaration auprès des services
              fiscaux concernés (taxe d’habitation et taxe de services communaux, le cas échéant).
            </p>
          </div>

          <p className="text-sm italic">
            Ce guide présente les grandes lignes du processus à titre indicatif et ne constitue pas
            un conseil juridique, fiscal ou financier. Les démarches, frais et délais précis
            dépendent de chaque situation : votre consultant M. Confidential, votre notaire et,
            selon les cas, votre banque sont les mieux placés pour vous accompagner dans le détail.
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
          <LinkButton href="/biens?transaction=SALE">Voir les biens à vendre</LinkButton>
          <LinkButton href="/contact" variant="secondary">
            Parler à un consultant
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}
