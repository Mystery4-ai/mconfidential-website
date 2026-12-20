import { ShieldCheck } from "lucide-react";
import { Container } from "./container";

// Confirmed real clients/partners under confidential framework agreements —
// not placeholder logos. Each is a simplified line-art recreation (not a
// reproduction of the entity's actual trademarked logo artwork).
const logos = [
  {
    label: "Télécoms & Digital",
    node: (
      <svg className="h-8 max-w-[130px] fill-current text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 140 40">
        <rect x="0" y="5" width="30" height="30" rx="2" className="fill-espresso-deep" />
        <text x="42" y="27" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="21" fontWeight="700" letterSpacing="-0.5" fill="currentColor">orange</text>
      </svg>
    ),
  },
  {
    label: "Automobile & Industrie",
    node: (
      <svg className="h-8 max-w-[140px] text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 160 40" fill="none">
        <path d="M16 4 L28 20 L16 36 L4 20 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M16 11 L22 20 L16 29 L10 20 Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <text x="38" y="21" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="14" fontWeight="700" letterSpacing="1.5" fill="currentColor">RENAULT</text>
        <text x="38" y="32" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="9" fontWeight="500" letterSpacing="2.8" fill="currentColor" opacity="0.75">GROUP</text>
      </svg>
    ),
  },
  {
    label: "Mines & Chimie Mondiale",
    node: (
      <svg className="h-8 max-w-[130px] text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 150 40" fill="none">
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M15 32 C12 24 10 16 16 8 C18 14 19 22 17 30" />
          <path d="M19 32 C22 24 24 16 18 8 C16 14 15 22 17 30" />
          <path d="M11 25 C6 21 8 15 13 14" />
          <path d="M23 25 C28 21 26 15 21 14" />
          <path d="M13 18 C9 14 11 9 15 9" />
          <path d="M21 18 C25 14 23 9 19 9" />
        </g>
        <text x="38" y="24" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="19" fontWeight="800" letterSpacing="1.2" fill="currentColor">OCP</text>
        <text x="96" y="24" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="11" fontWeight="600" letterSpacing="2" fill="currentColor" opacity="0.8">GROUP</text>
      </svg>
    ),
  },
  {
    label: "Ingénierie & Solutions",
    node: (
      <svg className="h-7 max-w-[110px] text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 110 32">
        <text x="5" y="24" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="24" fontWeight="800" fontStyle="italic" letterSpacing="1.5" fill="currentColor">JESA</text>
        <path d="M82 24 L94 8 L99 8 L87 24 Z" fill="currentColor" opacity="0.5" />
        <circle cx="99" cy="10" r="3.5" fill="#1a1c1a" />
      </svg>
    ),
  },
  {
    label: "Infrastructures",
    node: (
      <svg className="h-8 max-w-[140px] text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 160 38" fill="none">
        <path d="M6 10 H22 V15 H12 V20 H20 V25 H12 V30 H6 Z" fill="currentColor" />
        <path d="M28 8 H33 V30 H28 Z" fill="currentColor" />
        <path d="M38 12 L46 22 L38 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="55" y="20" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="12" fontWeight="700" letterSpacing="1" fill="currentColor">FUTURE PIPE</text>
        <text x="55" y="30" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="8.5" fontWeight="500" letterSpacing="2" fill="currentColor" opacity="0.75">INDUSTRIES</text>
      </svg>
    ),
  },
  {
    label: "Représentation Diplomatique",
    node: (
      <svg className="h-9 max-w-[160px] text-espresso-deep opacity-85 transition-opacity group-hover:opacity-100" viewBox="0 0 170 42" fill="none">
        <g transform="translate(8, 5) scale(0.72)" stroke="currentColor" strokeWidth="1.4">
          <circle cx="18" cy="18" r="10" strokeDasharray="3 2" />
          <polygon points="18,4 22,14 32,15 24,22 26,32 18,26 10,32 12,22 4,15 14,14" fill="none" strokeWidth="1.5" />
          <path d="M6 28 C2 20 5 10 12 6" strokeLinecap="round" />
          <path d="M30 28 C34 20 31 10 24 6" strokeLinecap="round" />
        </g>
        <text x="48" y="19" fontFamily="'Bodoni Moda', Georgia, serif" fontSize="11" fontWeight="600" letterSpacing="1.5" fill="currentColor">AMBASCIATA</text>
        <text x="48" y="31" fontFamily="'Bodoni Moda', Georgia, serif" fontSize="10.5" fontWeight="400" letterSpacing="2" fill="currentColor" opacity="0.85">D&apos;ITALIA</text>
      </svg>
    ),
  },
  {
    label: "Corps Diplomatique",
    node: (
      <svg className="h-9 max-w-[160px] text-espresso-deep opacity-85 transition-opacity group-hover:opacity-100" viewBox="0 0 170 42" fill="none">
        <g transform="translate(6, 4) scale(0.68)" stroke="currentColor" strokeWidth="1.3">
          <path d="M22 6 L26 14 L38 12 L30 20 L35 30 L22 25 L9 30 L14 20 L6 12 L18 14 Z" fill="none" />
          <circle cx="22" cy="10" r="4" strokeWidth="1" />
          <path d="M17 20 L27 20 L25 28 L22 30 L19 28 Z" fill="none" />
        </g>
        <text x="44" y="18" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="10.5" fontWeight="700" letterSpacing="1.2" fill="currentColor">U.S. EMBASSY</text>
        <text x="44" y="30" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="8.5" fontWeight="500" letterSpacing="1.5" fill="currentColor" opacity="0.8">&amp; CONSULATES</text>
      </svg>
    ),
  },
  {
    label: "Automotive Prestige",
    node: (
      <svg className="h-8 max-w-[130px] text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 130 38" fill="none">
        <circle cx="20" cy="19" r="12" stroke="currentColor" strokeWidth="2" />
        <path d="M29 10 L35 4 M30 4 H35 V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="7" y="14.5" width="26" height="9" rx="1" fill="currentColor" />
        <text x="9.5" y="21.5" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="6.5" fontWeight="800" letterSpacing="1" fill="#ffffff">VOLVO</text>
        <text x="44" y="23" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="14" fontWeight="700" letterSpacing="2" fill="currentColor">VOLVO</text>
      </svg>
    ),
  },
  {
    label: "Audit & Advisory",
    node: (
      <svg className="h-7 max-w-[125px] text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 120 32">
        <text x="2" y="23" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="20" fontWeight="700" letterSpacing="-0.5" fill="currentColor">Deloitte</text>
        <circle cx="92" cy="22" r="2.8" fill="#1a1c1a" />
      </svg>
    ),
  },
  {
    label: "Conseil & Expertise",
    node: (
      <svg className="h-7 max-w-[120px] text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 120 32">
        <text x="10" y="24" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="24" fontWeight="800" letterSpacing="3" fill="currentColor">KPMG</text>
      </svg>
    ),
  },
  {
    label: "Stratégie de Direction",
    node: (
      <svg className="h-7 max-w-[120px] text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 120 32">
        <text x="12" y="24" fontFamily="'Bodoni Moda', Georgia, serif" fontSize="24" fontWeight="700" letterSpacing="2" fill="currentColor">BCG</text>
      </svg>
    ),
  },
  {
    label: "Conseil en Stratégie",
    node: (
      <svg className="h-7 max-w-[160px] text-espresso-deep opacity-80 transition-opacity group-hover:opacity-100" viewBox="0 0 170 32">
        <text x="5" y="22" fontFamily="'Bodoni Moda', Georgia, serif" fontSize="14.5" fontWeight="600" fontStyle="italic" letterSpacing="0.3" fill="currentColor">McKinsey &amp; Company</text>
      </svg>
    ),
  },
];

function LogoCard({ label, node }: { label: string; node: React.ReactNode }) {
  return (
    <div className="group flex min-h-[110px] w-[200px] shrink-0 flex-col items-center justify-between rounded border border-border p-4 text-center transition-shadow hover:shadow-md sm:w-[220px]">
      <div className="flex w-full flex-1 items-center justify-center">{node}</div>
      <span className="mt-2 text-[11px] font-semibold uppercase tracking-wide text-charcoal-soft">
        {label}
      </span>
    </div>
  );
}

export function InstitutionalPartners() {
  return (
    <section className="border-b border-border bg-stone-sand/40 py-20">
      <Container>
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-2 inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-espresso-deep" />
            <span className="text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
              Relocation Corporate &amp; Investisseurs Institutionnels
            </span>
          </div>
          <h2 className="mb-3 font-serif text-3xl">
            Partenaires Institutionnels &amp; Multinationales de Premier Plan
          </h2>
          <p className="mx-auto max-w-2xl text-base text-charcoal-soft">
            M. Confidential accompagne les comités de direction, représentations diplomatiques et
            grands groupes internationaux dans l’installation de leurs dirigeants et l’arbitrage
            de leurs actifs immobiliers au Maroc.
          </p>
        </div>

        <div className="marquee-container relative mb-10 w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-stone-sand/40 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-stone-sand/40 to-transparent" />
          <div className="marquee-track gap-4 py-1">
            {[...logos, ...logos].map((logo, i) => (
              <LogoCard key={`${logo.label}-${i}`} label={logo.label} node={logo.node} />
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-stone-travertine px-5 py-2 text-center">
            <ShieldCheck size={16} strokeWidth={1.5} className="text-charcoal-soft" />
            <span className="text-xs font-semibold uppercase tracking-wide text-charcoal">
              Accords-cadres confidentiels • Relocation d’Excellence C-Level &amp; Corps Diplomatique
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
