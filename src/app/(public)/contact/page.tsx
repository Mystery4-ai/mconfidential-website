import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { ContactForm } from "@/components/property/contact-form";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/ui/breadcrumbs";
import { LinkButton } from "@/components/ui/button";
import { contactAction } from "./actions";
import { getAgencySettings } from "@/lib/settings";
import { jsonLdScript, faqJsonLd } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez M. Confidential, agence immobilière premium à Casablanca, Dar Bouazza et Marrakech, pour toute question sur un bien ou votre projet immobilier.",
  alternates: { canonical: "/contact" },
};

const faqs = [
  {
    question: "Sous combien de temps un consultant me répond-il ?",
    answer:
      "Un consultant M. Confidential revient généralement vers vous rapidement après l’envoi du formulaire, pour préciser votre recherche ou organiser une visite.",
  },
  {
    question: "Puis-je échanger à distance si je ne suis pas sur place ?",
    answer:
      "Oui. De nombreux clients résident à l’étranger : un premier échange téléphonique ou en visioconférence permet de cadrer le projet avant toute visite sur place.",
  },
  {
    question: "Dois-je préciser un bien en particulier pour vous écrire ?",
    answer:
      "Non, ce n’est pas nécessaire. Vous pouvez simplement décrire votre recherche, votre budget ou votre projet de vente — un consultant affine ensuite la sélection avec vous.",
  },
];

export default async function ContactPage() {
  const settings = await getAgencySettings();
  const breadcrumbItems = [{ label: "Accueil", href: "/" }, { label: "Contact" }];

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
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs items={breadcrumbItems} />

          <h1 className="mt-4 font-serif text-3xl">Contact</h1>
          <p className="mt-3 text-charcoal-soft">
            Une question, un projet d’achat, de vente ou de location ? Écrivez-nous, un consultant
            M. Confidential vous répond rapidement.
          </p>

          <div className="mt-10 grid gap-10 md:grid-cols-5">
            <div className="md:col-span-2">
              <p className="text-xs font-medium uppercase tracking-wide text-charcoal-soft">
                Coordonnées
              </p>
              <div className="mt-3 space-y-2 text-sm text-charcoal-soft">
                {settings.phone && <p>{settings.phone}</p>}
                {settings.email && <p>{settings.email}</p>}
                {settings.address && <p>{settings.address}</p>}
                {settings.city && <p>{settings.city}, Maroc</p>}
                {!settings.phone && !settings.email && !settings.address && (
                  <p>Utilisez le formulaire ci-contre, un consultant vous recontactera.</p>
                )}
              </div>

              <p className="mt-8 text-xs font-medium uppercase tracking-wide text-charcoal-soft">
                Confidentialité
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                Les informations transmises via ce formulaire sont utilisées exclusivement par
                M. Confidential pour traiter votre demande et ne sont jamais cédées à des tiers.
              </p>

              <p className="mt-8 text-xs font-medium uppercase tracking-wide text-charcoal-soft">
                Vous souhaitez vendre ou louer ?
              </p>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                Demandez plutôt une estimation précise de votre bien.
              </p>
              <div className="mt-4">
                <LinkButton href="/estimation" variant="secondary">
                  Estimer mon bien
                </LinkButton>
              </div>
            </div>

            <div className="md:col-span-3">
              <ContactForm action={contactAction} />
            </div>
          </div>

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
        </div>
      </Container>
    </>
  );
}
