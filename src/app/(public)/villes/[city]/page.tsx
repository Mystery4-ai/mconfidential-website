import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PropertyCard } from "@/components/property/property-card";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { searchProperties, getDistinctCities } from "@/lib/properties";
import { neighborhoodDirectory } from "@/lib/neighborhoods";
import { jsonLdScript, propertyListJsonLd, faqJsonLd } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

// Short, defensible market-context paragraphs — no invented prices or
// statistics, just the kind of general-knowledge framing a local agent
// would give. Falls back to a generic paragraph for any city not listed
// here, so a newly-added city never ships with a blank/thin page.
const CITY_OVERVIEWS: Record<string, string> = {
  Casablanca:
    "Capitale économique du Maroc, Casablanca concentre une offre résidentielle variée : villas familiales à Anfa ou Ain Diab, appartements de standing à Gauthier ou Racine, et programmes récents en périphérie. M. Confidential y sélectionne des biens alliant emplacement, qualité de construction et potentiel patrimonial.",
  "Dar Bouazza":
    "À quelques minutes de Casablanca, Dar Bouazza s’est imposée comme une destination résidentielle prisée pour ses villas avec piscine, ses résidences sécurisées et son cadre de vie tourné vers l’océan Atlantique — recherchée aussi bien en résidence principale qu’en résidence secondaire.",
  Marrakech:
    "Marrakech conjugue rayonnement touristique et marché résidentiel dynamique : riads dans la médina, villas dans la palmeraie ou à Targa, appartements à Guéliz et Hivernage. M. Confidential y accompagne acquéreurs et investisseurs à la recherche d’un bien d’exception.",
};

const CITY_OVERVIEW_FALLBACK = (city: string) =>
  `${city} fait partie des zones où M. Confidential sélectionne des biens avec la même exigence : emplacement, qualité de construction et accompagnement personnalisé, de la première visite jusqu’à la signature.`;

async function resolveCity(encoded: string) {
  const target = decodeURIComponent(encoded);
  const cities = await getDistinctCities();
  return cities.find((c) => c.toLowerCase() === target.toLowerCase()) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: encoded } = await params;
  const city = await resolveCity(encoded);
  if (!city) return {};

  return {
    title: `Immobilier à ${city}`,
    description: `Biens à vendre et à louer à ${city} sélectionnés par M. Confidential, agence immobilière premium.`,
    alternates: { canonical: `/villes/${encodeURIComponent(city)}` },
  };
}

export default async function CityPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: encoded } = await params;
  const city = await resolveCity(encoded);
  if (!city) notFound();

  const { items, total } = await searchProperties({ city, page: 1 });
  const neighborhoods = neighborhoodDirectory.find((g) => g.city === city)?.neighborhoods ?? [];

  const breadcrumbItems = [
    { label: "Accueil", href: "/" },
    { label: "Biens", href: "/biens" },
    { label: city },
  ];

  const faqs = [
    {
      question: `Quels types de biens trouve-t-on à ${city} ?`,
      answer: `Notre sélection à ${city} couvre villas, appartements et, selon les secteurs, riads ou propriétés d’exception — des biens choisis pour leur emplacement et leur qualité plutôt qu’un catalogue exhaustif.`,
    },
    {
      question: `M. Confidential accompagne-t-elle les acquéreurs non-résidents à ${city} ?`,
      answer:
        "Oui. Les visites, la négociation et le suivi administratif peuvent être coordonnés à distance, avec des points réguliers jusqu’à la signature.",
    },
  ];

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
      {items.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(propertyListJsonLd(items, SITE_URL)) }}
        />
      )}

      <Breadcrumbs items={breadcrumbItems} />

      <h1 className="mt-4 font-serif text-3xl">Immobilier à {city}</h1>
      <p className="mt-3 max-w-2xl text-charcoal-soft">
        M. Confidential sélectionne des biens à vendre et à louer à {city}, avec un accompagnement
        personnalisé de la recherche jusqu’à la signature. {total} bien{total > 1 ? "s" : ""}{" "}
        actuellement disponible{total > 1 ? "s" : ""}.
      </p>
      <p className="mt-4 max-w-2xl leading-relaxed text-charcoal-soft">
        {CITY_OVERVIEWS[city] ?? CITY_OVERVIEW_FALLBACK(city)}
      </p>

      {neighborhoods.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {neighborhoods.map((n) => (
            <Link
              key={n}
              href={`/quartiers/${encodeURIComponent(city)}/${encodeURIComponent(n)}`}
              className="rounded-full border border-border bg-white px-3 py-1.5 text-xs text-charcoal transition-colors hover:border-charcoal"
            >
              {n}
            </Link>
          ))}
        </div>
      )}

      {items.length === 0 ? (
        <p className="mt-10 text-charcoal-soft">
          Aucun bien publié à {city} pour le moment. Revenez bientôt ou contactez-nous pour être
          informé des nouvelles opportunités.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((property) => (
            <PropertyCard key={property.slug} property={property} />
          ))}
        </div>
      )}

      <div className="mt-16 border-t border-border pt-10">
        <h2 className="font-serif text-xl">Questions fréquentes</h2>
        <dl className="mt-6 space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <dt className="font-medium text-charcoal">{faq.question}</dt>
              <dd className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Container>
  );
}
