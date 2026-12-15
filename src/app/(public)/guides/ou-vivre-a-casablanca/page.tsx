import type { Metadata } from "next";
import Link from "next/link";
import { Users, Briefcase, Waves, Building2, TreePine } from "lucide-react";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { jsonLdScript, faqJsonLd } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

export const metadata: Metadata = {
  title: "Où vivre à Casablanca : guide des quartiers par profil",
  description:
    "Quel quartier de Casablanca choisir selon votre profil : familles, jeunes actifs, bord de mer, affaires ou quartiers résidentiels établis. Le guide de M. Confidential.",
  alternates: { canonical: "/guides/ou-vivre-a-casablanca" },
};

const breadcrumbItems = [
  { label: "Accueil", href: "/" },
  { label: "Guides", href: "/guides" },
  { label: "Où vivre à Casablanca" },
];

type Profile = {
  id: string;
  icon: typeof Users;
  title: string;
  description: string;
  neighborhoods: string[];
};

// Every neighborhood linked here must exist in neighborhoodDirectory
// (src/lib/neighborhoods.ts) under "Casablanca" — this page is a curated
// reading of that same taxonomy, grouped by who each area tends to suit,
// not a separate or invented list.
const profiles: Profile[] = [
  {
    id: "familles",
    icon: Users,
    title: "Familles avec enfants",
    description:
      "Pour les familles, la priorité va souvent aux écoles, au calme et aux espaces verts. Anfa, Racine et CIL concentrent la plupart des établissements internationaux de la ville et offrent un cadre résidentiel posé, avec des avenues arborées propices aux enfants.",
    neighborhoods: ["Anfa", "Racine", "CIL"],
  },
  {
    id: "jeunes-actifs",
    icon: Briefcase,
    title: "Jeunes actifs et vie urbaine",
    description:
      "Pour qui veut tout avoir à portée de pied — bureaux, cafés, vie nocturne — Gauthier et Maarif offrent la densité et l’animation du centre, avec un marché locatif actif pour les appartements de standing.",
    neighborhoods: ["Gauthier", "Maarif"],
  },
  {
    id: "bord-de-mer",
    icon: Waves,
    title: "Bord de mer et lifestyle balnéaire",
    description:
      "Pour un cadre de vie tourné vers l’océan, Ain Diab et son extension bordent directement la Corniche, entre plages, restaurants et vie nocturne. Tamaris 1, un peu plus au sud, offre un cadre résidentiel plus calme avec des villas et jardins.",
    neighborhoods: ["Ain Diab", "Ain Diab Extension", "Tamaris 1"],
  },
  {
    id: "affaires",
    icon: Building2,
    title: "Affaires et investissement",
    description:
      "Casablanca Finance City concentre sièges d’entreprises et programmes résidentiels haut de gamme récents, tandis que Casanearshore attire une population de cadres liée aux métiers de l’offshoring — deux secteurs portés par une demande locative professionnelle soutenue.",
    neighborhoods: ["Casablanca Finance City (CFC)", "Casanearshore"],
  },
  {
    id: "residentiel",
    icon: TreePine,
    title: "Quartiers résidentiels établis",
    description:
      "Bourgogne, Oasis et Palmier offrent un bon équilibre entre calme résidentiel, commerces de proximité et accessibilité, souvent avec un rapport qualité-prix plus favorable que les quartiers les plus prisés du centre.",
    neighborhoods: ["Bourgogne", "Oasis", "Palmier"],
  },
];

const faqs = [
  {
    question: "Quel est le quartier le plus calme de Casablanca ?",
    answer:
      "Anfa, Racine et Tamaris 1 comptent parmi les secteurs les plus résidentiels et calmes de Casablanca, avec des avenues arborées et une majorité de villas ou d’immeubles de standing.",
  },
  {
    question: "Où vivre à Casablanca pour une famille avec enfants ?",
    answer:
      "Anfa, Racine et CIL sont particulièrement recherchés par les familles pour leur proximité avec les écoles internationales et leur cadre résidentiel posé.",
  },
  {
    question: "Quel quartier choisir pour investir à Casablanca ?",
    answer:
      "Gauthier et Maarif bénéficient d’une demande locative dense côté jeunes actifs, tandis que Casablanca Finance City et Casanearshore répondent à une demande professionnelle portée par les entreprises installées à proximité.",
  },
  {
    question: "Quel quartier privilégier pour vivre près de la mer à Casablanca ?",
    answer:
      "Ain Diab et son extension bordent directement la Corniche et l’océan Atlantique, entre plages, restaurants et vie nocturne.",
  },
];

export default function WhereToLiveCasablancaPage() {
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
        <h1 className="mt-4 font-serif text-3xl">Où vivre à Casablanca : le guide par profil</h1>
        <p className="mt-3 text-charcoal-soft">
          Casablanca est une ville vaste et plurielle : le bon quartier dépend moins d’un
          classement universel que de ce que vous cherchez — calme résidentiel, vie urbaine,
          proximité de la mer ou des écoles. Ce guide organise nos quartiers autour de cinq
          profils courants.
        </p>

        <div className="mt-10 space-y-12">
          {profiles.map((profile) => (
            <div key={profile.id} id={profile.id} className="border-t border-border pt-10 first:border-t-0 first:pt-0">
              <profile.icon size={24} strokeWidth={1.5} className="text-olive" />
              <h2 className="mt-3 font-serif text-xl text-charcoal">{profile.title}</h2>
              <p className="mt-2 leading-relaxed text-charcoal-soft">{profile.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.neighborhoods.map((n) => (
                  <Link
                    key={n}
                    href={`/quartiers/Casablanca/${encodeURIComponent(n)}`}
                    className="rounded-full border border-border bg-white px-3 py-1.5 text-xs text-charcoal transition-colors hover:border-charcoal"
                  >
                    {n}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border pt-10">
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

        <div className="mt-10 flex flex-wrap gap-4">
          <LinkButton href="/villes/Casablanca">Voir les biens à Casablanca</LinkButton>
          <LinkButton href="/contact" variant="secondary">
            Être conseillé sur un quartier
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}
