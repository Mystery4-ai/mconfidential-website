import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ShieldCheck,
  Building2,
  Handshake,
  Gem,
  TrendingUp,
  Sofa,
  KeyRound,
  Lightbulb,
  Lock,
  ArrowRight,
} from "lucide-react";
import { getFeaturedProperties, getDistinctCities } from "@/lib/properties";
import { getAgencySettings } from "@/lib/settings";
import { neighborhoodDirectory } from "@/lib/neighborhoods";
import { Container } from "@/components/layout/container";
import { LinkButton } from "@/components/ui/button";
import { HomeSearchForm } from "@/components/property/home-search-form";
import { FeaturedPropertiesGrid } from "@/components/property/featured-properties-grid";
import { ContactForm } from "@/components/property/contact-form";
import { InstitutionalPartners } from "@/components/layout/institutional-partners";
import { jsonLdScript } from "@/lib/json-ld";
import { valuationAction } from "./estimation/actions";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getAgencySettings();
  return {
    title: settings.seoDefaultTitle ? { absolute: settings.seoDefaultTitle } : undefined,
    description: settings.seoDefaultDescription || undefined,
    alternates: { canonical: "/" },
  };
}

// Distinct from "Nos Partenaires & Alliances" below, which groups the
// agency's own professional network (architects, notaires, banques) by
// category rather than naming specific entities.
const reasons = [
  {
    icon: ShieldCheck,
    title: "Discrétion",
    description: "Confidentialité assurée à chaque étape, pour les acheteurs comme pour les vendeurs.",
  },
  {
    icon: Building2,
    title: "Expertise locale",
    description: "Une connaissance fine des quartiers et du marché immobilier à Casablanca, Dar Bouazza et Marrakech.",
  },
  {
    icon: Handshake,
    title: "Accompagnement sur mesure",
    description: "Un consultant dédié qui vous suit de la première visite jusqu’à la signature.",
  },
  {
    icon: Gem,
    title: "Sélection exigeante",
    description: "Des biens choisis avec exigence, pour une offre qualitative plutôt qu’exhaustive.",
  },
];

const services = [
  {
    icon: TrendingUp,
    title: "Investissement immobilier",
    description: "Identification d’opportunités et accompagnement dans vos projets d’investissement locatif ou patrimonial.",
  },
  {
    icon: Sofa,
    title: "Home Staging",
    description: "Mise en valeur de votre bien pour en révéler tout le potentiel avant sa mise sur le marché.",
  },
  {
    icon: KeyRound,
    title: "Transactions immobilières",
    description: "Un accompagnement complet, de l’estimation à la signature, pour l’achat, la vente ou la location.",
  },
  {
    icon: Lightbulb,
    title: "Conseil",
    description: "Un regard d’expert sur votre projet immobilier, pour avancer avec des décisions éclairées.",
  },
];

// Generic professional network — categories only, no named firms. Distinct
// from InstitutionalPartners below, which names specific confirmed clients.
const alliances = [
  {
    initials: "AA",
    title: "Studios d’Architecture & Design",
    description: "Architectes DPLG et décorateurs d’intérieur pour révéler le potentiel de chaque espace.",
    tag: "Casablanca • Marrakech",
  },
  {
    initials: "NL",
    title: "Notaires & Conseil Juridique",
    description: "Sécurisation des titres fonciers, structuration fiscale et accompagnement des investisseurs étrangers.",
    tag: "Sécurité juridique",
  },
  {
    initials: "BP",
    title: "Banque Privée & Gestion de Fortune",
    description: "Solutions de financement sur mesure et ingénierie patrimoniale dédiée aux actifs immobiliers.",
    tag: "Ingénierie financière",
  },
  {
    initials: "IN",
    title: "Réseaux Internationaux de Prestige",
    description: "Visibilité ciblée auprès d’acquéreurs internationaux en Europe, au Moyen-Orient et en Amérique du Nord.",
    tag: "Portée internationale",
  },
];

// Decorative imagery only (hero background, agency portrait) — never used
// for actual property photos, which always come from real listing data.
const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDzaZxKX-_RxPJZzKCPESnmSxSUlwcYRqqPlE8B8eE4H_klfPgLZ1pTwkFNrL1d1FcSP9iPbMbntrH2T-S2iIhflBZrHkaHKwXQHz4YiuhitgjOwIgyPPhFQb6Tny6OvmPkiA5bybHmFzlxcxJC2cixa5-AeA-d4f4_lpeA3rX_3-P6GoX9OilohSpAO1WKNCFkd47ISEMoT2Vvol8b60Dx3AhGUu8xnlFGXEgUMagy";
const AGENCY_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAS0Mktup9pHZwCRpd5bzvZ0q2eap97TAxoopN5ZoQFfd-voalKZbxoCDl3ZqJnEBS1GcEYI-Aq_zgOQP11yfLFdC8bSwOsW8npTbg8e5xGbszWbu8LeoP-rAsHEzkkpruImg9qJIlItSqoMtQpnwBmlfPMQTm4KW8AemiBDQhlNJklpRmm21I16TNQMC_EtqoCKa2-WRp64fxtmXyKP0T8Pcbi7vthIbLw7u_LMhhd";

export default async function HomePage() {
  const [settings, featured, cities] = await Promise.all([
    getAgencySettings(),
    getFeaturedProperties(6),
    getDistinctCities(),
  ]);

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: settings.agencyName,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma",
    areaServed: "Casablanca, Maroc",
    ...(settings.phone ? { telephone: settings.phone } : {}),
    ...(settings.email ? { email: settings.email } : {}),
    ...(settings.address ? { address: { "@type": "PostalAddress", streetAddress: settings.address } } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd) }}
      />

      {/* 1. HERO & SEARCH */}
      <section className="relative overflow-hidden bg-espresso-deep pb-16 pt-32 text-stone-travertine">
        <Image
          src={HERO_IMAGE}
          alt="Villa de prestige à Anfa, Casablanca"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso-deep/80 via-espresso-deep/55 to-espresso-deep" />

        <Container className="relative z-10">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-stone-sand" />
              <span className="text-xs font-semibold uppercase tracking-wide text-stone-sand">
                Casablanca • Dar Bouazza • Marrakech
              </span>
            </div>
            <h1 className="font-serif text-4xl leading-tight md:text-6xl">
              {settings.heroHeadline || "Biens d’exception"}
            </h1>
            {settings.heroSubheadline && (
              <p className="mt-5 max-w-xl text-base text-stone-sand md:text-lg">
                {settings.heroSubheadline}
              </p>
            )}
          </div>

          <div className="mt-10 w-full max-w-5xl text-left">
            <HomeSearchForm cities={cities} />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-stone-sand">
              Accès rapide :
            </span>
            {["Villas vue mer", "Penthouses", "Riads & Palais"].map((label) => (
              <Link
                key={label}
                href="/biens"
                className="rounded-full bg-white/10 px-4 py-1.5 text-sm text-stone-travertine transition-colors hover:bg-white/20"
              >
                {label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-sm text-stone-travertine transition-colors hover:bg-white/20"
            >
              <Lock size={12} strokeWidth={1.5} />
              Off-Market NDA
            </Link>
          </div>
        </Container>
      </section>

      {/* 2. TRUST BAR */}
      <section className="bg-stone-travertine py-10">
        <Container>
          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-6 text-center">
            <div>
              <p className="font-serif text-3xl text-charcoal">100%</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                Biens vérifiés &amp; titrés
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-charcoal">35%</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                Mandats off-market
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. CURATED PROPERTY SELECTION */}
      <section className="py-20">
        <Container>
          <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                À l’affiche
              </p>
              <h2 className="mt-2 font-serif text-3xl">Sélection de biens d’exception</h2>
            </div>
            <Link href="/biens" className="text-sm text-charcoal underline underline-offset-4">
              Voir tout le catalogue →
            </Link>
          </div>

          {featured.length === 0 ? (
            <p className="text-charcoal-soft">
              Aucun bien publié pour le moment. Ajoutez-en depuis le backoffice.
            </p>
          ) : (
            <FeaturedPropertiesGrid properties={featured} />
          )}

          <div className="mt-10 text-center">
            <LinkButton href="/biens" variant="secondary">
              Voir tous les biens
            </LinkButton>
          </div>
        </Container>
      </section>

      {/* 4. INSTITUTIONAL PARTNERS */}
      <InstitutionalPartners />

      {/* 5. L'AGENCE */}
      <section className="bg-stone-travertine py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <div className="aspect-[4/5] overflow-hidden rounded-lg bg-stone-sand shadow-md">
                <Image
                  src={AGENCY_IMAGE}
                  alt={settings.agencyName}
                  width={600}
                  height={750}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative z-10 -mt-16 ml-auto mr-6 hidden max-w-xs rounded-lg bg-white p-5 shadow-lg sm:block">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                  Philosophie
                </p>
                <p className="font-serif text-lg">L’exigence au service de votre projet</p>
              </div>
            </div>

            <div className="flex flex-col gap-8 lg:col-span-7">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                  L’agence
                </p>
                <h2 className="mb-4 font-serif text-3xl">{settings.agencyName}</h2>
                {settings.aboutText && (
                  <p className="text-base leading-relaxed text-charcoal-soft">
                    {settings.aboutText.length > 420
                      ? settings.aboutText.slice(0, 420).trimEnd() + "…"
                      : settings.aboutText}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {reasons.map((r) => (
                  <div key={r.title} className="rounded-lg bg-white p-5">
                    <r.icon size={22} strokeWidth={1.5} className="mb-3 text-charcoal-soft" />
                    <p className="mb-1 font-serif text-lg">{r.title}</p>
                    <p className="text-sm leading-relaxed text-charcoal-soft">{r.description}</p>
                  </div>
                ))}
              </div>

              <div>
                <LinkButton href="/agence">Découvrir l’agence →</LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 6. STRATEGIC PARTNERS & ALLIANCES */}
      <section id="partenaires" className="py-20">
        <Container>
          <div className="mb-10 max-w-2xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
              Écosystème de confiance
            </p>
            <h2 className="mb-3 font-serif text-3xl">Nos Partenaires &amp; Alliances</h2>
            <p className="text-base text-charcoal-soft">
              Chaque acquisition d’exception s’appuie sur un cercle restreint d’experts reconnus
              pour leur rigueur et leur savoir-faire.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {alliances.map((a) => (
              <div key={a.title} className="flex flex-col justify-between gap-4 rounded-2xl bg-stone-travertine p-6">
                <div>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white">
                    <span className="font-serif text-lg text-charcoal-soft">{a.initials}</span>
                  </div>
                  <p className="mb-1.5 font-serif text-lg">{a.title}</p>
                  <p className="text-sm text-charcoal-soft">{a.description}</p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                  {a.tag}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. TERRITOIRES D'EXCELLENCE */}
      <section className="bg-stone-travertine py-20">
        <Container>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
            Explorer par quartier
          </p>
          <h2 className="mb-10 font-serif text-3xl">Nos Territoires d’Excellence</h2>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {neighborhoodDirectory.map(({ city, neighborhoods }) => (
              <div key={city} className="rounded-2xl bg-white p-8">
                <div className="mb-6 flex items-center justify-between">
                  <p className="font-serif text-xl">{city}</p>
                  <Link
                    href={`/villes/${encodeURIComponent(city)}`}
                    className="text-xs font-semibold uppercase tracking-wide text-charcoal-soft hover:text-charcoal"
                  >
                    Explorer →
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2">
                  {neighborhoods.map((n) => (
                    <Link
                      key={n}
                      href={`/quartiers/${encodeURIComponent(city)}/${encodeURIComponent(n)}`}
                      className="rounded bg-stone-travertine px-3 py-1.5 text-sm text-charcoal transition-colors hover:bg-stone-sand"
                    >
                      {n}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 8. SERVICES */}
      <section className="py-20">
        <Container>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
            Nos services
          </p>
          <h2 className="mb-10 font-serif text-3xl">Un accompagnement complet</h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl bg-stone-travertine p-6">
                <s.icon size={22} strokeWidth={1.5} className="mb-3 text-charcoal-soft" />
                <p className="mb-1.5 font-serif text-lg">{s.title}</p>
                <p className="text-sm leading-relaxed text-charcoal-soft">{s.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. DUAL CONVERSION HUB */}
      <section id="cercle-prive" className="pb-20">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-2xl bg-stone-travertine p-8">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
                Vendre ou louer
              </p>
              <h3 className="mb-3 font-serif text-2xl">Estimez votre bien sous 24h</h3>
              <p className="mb-6 text-sm leading-relaxed text-charcoal-soft">
                Confiez-nous votre propriété : nos consultants réalisent une estimation
                confidentielle et précise.
              </p>
              <ContactForm
                action={valuationAction}
                messageLabel="Précisions sur le bien (facultatif)"
                successMessage="Merci. Un consultant senior M. Confidential vous contactera sous 24h."
                submitLabel="Demander une estimation"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-espresso-deep p-8 text-stone-travertine">
              <div>
                <div className="mb-3 inline-flex items-center gap-1.5 text-stone-sand">
                  <Lock size={16} strokeWidth={1.5} />
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    Accès sur accréditation
                  </span>
                </div>
                <h3 className="mb-3 font-serif text-2xl">Le Cercle Privé Off-Market</h3>
                <p className="text-sm leading-relaxed text-stone-sand">
                  35% de nos mandats ne sont jamais publiés. Accédez à notre portefeuille
                  confidentiel de villas d’architecte, riads historiques et domaines privés sous
                  accord de non-divulgation (NDA).
                </p>
              </div>
              <div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded bg-stone-travertine px-6 py-3 text-sm font-semibold uppercase tracking-wide text-espresso-deep transition-colors hover:bg-white"
                >
                  Accéder au catalogue privé
                  <ArrowRight size={16} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
