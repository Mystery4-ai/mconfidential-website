import type { Metadata } from "next";
import {
  Fingerprint,
  Scale,
  KeyRound,
  Globe2,
  MessageCircle,
  SearchCheck,
  Handshake,
  FileSignature,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { getAgencySettings } from "@/lib/settings";
import { getDistinctCities } from "@/lib/properties";
import { db } from "@/lib/db";
import { jsonLdScript, faqJsonLd } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

export const metadata: Metadata = {
  title: "L’agence",
  description:
    "M. Confidential, agence immobilière premium à Casablanca, Dar Bouazza et Marrakech. Notre histoire, nos valeurs, notre méthode et notre équipe de consultants.",
  alternates: { canonical: "/agence" },
};

// Distinct from the homepage's "reasons" grid — those sell the service
// (why book a visit with us), these explain the brand itself (why it
// exists, what it stands for), so the two pages don't read as duplicates.
const values = [
  {
    icon: Fingerprint,
    title: "Un nom qui est un principe",
    description:
      "« Confidential » n’est pas qu’un nom : c’est un engagement. Chaque mandat, chaque visite, chaque négociation est traitée avec la discrétion que mérite un patrimoine.",
  },
  {
    icon: Scale,
    title: "L’exigence comme filtre",
    description:
      "Nous préférons une sélection courte et juste à un catalogue exhaustif. Un bien rejoint notre portefeuille parce qu’il a quelque chose à dire — pas seulement une adresse.",
  },
  {
    icon: KeyRound,
    title: "Du sur-mesure, pas un parcours type",
    description:
      "Un investisseur non-résident, une famille qui s’installe, un propriétaire qui revend : chaque projet a sa propre temporalité et ses propres priorités. Nous nous adaptons, pas l’inverse.",
  },
  {
    icon: Globe2,
    title: "Casablanca, Dar Bouazza, Marrakech",
    description:
      "Trois marchés aux dynamiques différentes — capitale économique, littoral résidentiel, ville impériale et touristique — que nous suivons de près pour conseiller avec justesse.",
  },
];

const process_ = [
  {
    icon: MessageCircle,
    title: "Écoute & cadrage du projet",
    description:
      "Un premier échange pour comprendre votre recherche ou votre bien : budget, localisation, usage, délais. Rien n’est standard, tout part de là.",
  },
  {
    icon: SearchCheck,
    title: "Sélection ciblée & visites",
    description:
      "Nous présentons uniquement les biens réellement pertinents, et organisons des visites privées adaptées à votre disponibilité.",
  },
  {
    icon: Handshake,
    title: "Négociation & accompagnement",
    description:
      "De l’offre au compromis, nous défendons vos intérêts et coordonnons les parties prenantes — notaire, banque, syndic — pour fluidifier chaque étape.",
  },
  {
    icon: FileSignature,
    title: "Signature & suivi",
    description:
      "Après la signature, la relation continue : état des lieux, remise des clés, ou mise en location de votre nouveau bien si vous le souhaitez.",
  },
];

const faqs = [
  {
    question: "Dans quelles villes M. Confidential intervient-elle ?",
    answer:
      "Nous opérons principalement à Casablanca et Dar Bouazza, ainsi qu’à Marrakech. Notre connaissance fine de ces marchés nous permet de conseiller avec précision, plutôt que de couvrir l’ensemble du territoire de façon superficielle.",
  },
  {
    question: "Travaillez-vous uniquement sur des biens haut de gamme ?",
    answer:
      "Notre sélection privilégie des biens qui se distinguent par leur emplacement, leur architecture ou leur rareté — villas, appartements de standing, riads, propriétés d’exception. C’est l’exigence de la sélection qui définit notre positionnement, pas uniquement le prix.",
  },
  {
    question: "Accompagnez-vous les investisseurs non-résidents ?",
    answer:
      "Oui. De nombreux clients de M. Confidential résident à l’étranger. Les visites, la négociation et le suivi administratif peuvent être coordonnés à distance, avec des points réguliers jusqu’à la signature.",
  },
  {
    question: "Comment démarrer un projet avec M. Confidential ?",
    answer:
      "Un simple message suffit : décrivez votre recherche ou votre bien via notre page de contact, et un consultant vous recontacte rapidement pour un premier échange, sans engagement.",
  },
];

export default async function AgencyPage() {
  const [settings, consultants, cities] = await Promise.all([
    getAgencySettings(),
    db.user.findMany({
      where: { active: true },
      select: { id: true, name: true, title: true, bio: true, photoUrl: true },
      orderBy: { name: "asc" },
    }),
    getDistinctCities(),
  ]);

  const breadcrumbItems = [{ label: "Accueil", href: "/" }, { label: "L’agence" }];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(breadcrumbJsonLd(breadcrumbItems, SITE_URL)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(faqJsonLd(faqs)) }}
      />

      <Container className="py-16">
        <Breadcrumbs items={breadcrumbItems} />

        <div className="mx-auto mt-6 max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-wide text-charcoal-soft">
            L’agence
          </p>
          <h1 className="mt-2 font-serif text-4xl">{settings.agencyName}</h1>
          {settings.tagline && <p className="mt-3 text-charcoal-soft">{settings.tagline}</p>}

          {settings.aboutText && (
            <div className="mt-8 space-y-4 text-left leading-relaxed text-charcoal-soft">
              <h2 className="font-serif text-xl text-charcoal">Notre histoire</h2>
              {settings.aboutText.split("\n").filter(Boolean).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          )}
        </div>
      </Container>

      <Container className="border-t border-border py-16">
        <p className="text-xs font-medium uppercase tracking-wide text-charcoal-soft">
          Notre identité
        </p>
        <h2 className="mt-2 font-serif text-3xl">Ce que porte le nom M. Confidential</h2>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title}>
              <v.icon size={24} strokeWidth={1.5} className="text-olive" />
              <p className="mt-4 font-serif text-lg">{v.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{v.description}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container className="border-t border-border bg-ivory-dim py-16">
        <p className="text-xs font-medium uppercase tracking-wide text-charcoal-soft">
          Notre méthode
        </p>
        <h2 className="mt-2 font-serif text-3xl">De la première visite à la signature</h2>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {process_.map((p, i) => (
            <div key={p.title}>
              <p className="text-xs font-medium text-olive">{String(i + 1).padStart(2, "0")}</p>
              <p.icon size={24} strokeWidth={1.5} className="mt-3 text-olive" />
              <p className="mt-4 font-serif text-lg">{p.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{p.description}</p>
            </div>
          ))}
        </div>
      </Container>

      {cities.length > 0 && (
        <Container className="border-t border-border py-16">
          <p className="text-xs font-medium uppercase tracking-wide text-charcoal-soft">
            Zones d’intervention
          </p>
          <h2 className="mt-2 font-serif text-3xl">Où nous intervenons</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {cities.map((city) => (
              <LinkButton key={city} href={`/villes/${encodeURIComponent(city)}`} variant="secondary">
                Immobilier à {city}
              </LinkButton>
            ))}
          </div>
        </Container>
      )}

      {consultants.length > 0 && (
        <Container className="border-t border-border py-16">
          <p className="text-xs font-medium uppercase tracking-wide text-charcoal-soft">
            L’équipe
          </p>
          <h2 className="mt-2 font-serif text-3xl">Nos consultants</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {consultants.map((c) => (
              <div key={c.id} className="flex gap-4 border border-border p-5">
                <Avatar src={c.photoUrl} name={c.name} size={48} />
                <div>
                  <p className="font-serif text-lg">{c.name}</p>
                  {c.title && <p className="text-sm text-charcoal-soft">{c.title}</p>}
                  {c.bio && <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{c.bio}</p>}
                </div>
              </div>
            ))}
          </div>
        </Container>
      )}

      <Container className="border-t border-border py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-2xl">Questions fréquentes</h2>
          <dl className="mt-8 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-medium text-charcoal">{faq.question}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>

      <Container className="border-t border-border py-16 text-center">
        <h2 className="font-serif text-2xl">Un projet immobilier ?</h2>
        <p className="mx-auto mt-3 max-w-md text-charcoal-soft">
          Parlons de votre recherche ou de votre bien à vendre ou à louer.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <LinkButton href="/contact">Nous contacter</LinkButton>
          <LinkButton href="/estimation" variant="secondary">
            Estimer mon bien
          </LinkButton>
        </div>
      </Container>
    </>
  );
}
