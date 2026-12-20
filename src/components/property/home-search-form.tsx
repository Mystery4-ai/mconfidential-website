"use client";

import { useState } from "react";
import Link from "next/link";
import { Building2, MapPin, Lock, Search } from "lucide-react";
import { propertyTypeLabels } from "@/lib/labels";
import { sortedUniqueNeighborhoods } from "@/lib/neighborhoods";
import { BudgetSlider } from "./budget-slider";

const TABS = [
  { value: "SALE", label: "Acheter" },
  { value: "RENT", label: "Louer" },
  { value: "OFF_MARKET", label: "Off-Market" },
] as const;

type Tab = (typeof TABS)[number]["value"];

export function HomeSearchForm({ cities }: { cities: string[] }) {
  const [tab, setTab] = useState<Tab>("SALE");
  const fieldClass =
    "w-full rounded-md bg-stone-sand/60 py-3 pl-9 pr-3.5 text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-brass-accent";
  const iconClass = "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-soft";
  const neighborhoods = sortedUniqueNeighborhoods();

  return (
    <div className="rounded-xl border border-border bg-white/95 p-6 shadow-xl backdrop-blur">
      {/* Off-Market has no searchable inventory of its own yet — it's a
          confidential, request-only portfolio, so selecting it swaps the
          submit action to a contact request instead of a /biens filter. */}
      <div className="mb-4 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setTab(t.value)}
            className={
              tab === t.value
                ? "flex items-center gap-1.5 rounded-md bg-espresso-deep px-4 py-2 text-xs font-semibold uppercase tracking-wide text-stone-travertine shadow-sm"
                : "flex items-center gap-1.5 rounded-md bg-stone-sand/60 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-charcoal-soft transition-colors hover:text-charcoal"
            }
          >
            {t.value === "OFF_MARKET" && <Lock size={13} strokeWidth={1.5} />}
            {t.label}
          </button>
        ))}
      </div>

      <form action="/biens" method="get" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <input type="hidden" name="transaction" value={tab === "OFF_MARKET" ? "" : tab} />

        <div className="relative">
          <label htmlFor="type" className="sr-only">Type de bien</label>
          <Building2 size={16} strokeWidth={1.5} className={iconClass} />
          <select id="type" name="type" className={fieldClass} defaultValue="">
            <option value="">Tous types</option>
            {Object.entries(propertyTypeLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <label htmlFor="city" className="sr-only">Ville</label>
          <MapPin size={16} strokeWidth={1.5} className={iconClass} />
          <select id="city" name="city" className={fieldClass} defaultValue="">
            <option value="">Toutes les villes</option>
            {cities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>

        <div className="relative">
          <label htmlFor="neighborhood" className="sr-only">Quartier</label>
          <MapPin size={16} strokeWidth={1.5} className={iconClass} />
          <select id="neighborhood" name="neighborhood" className={fieldClass} defaultValue="">
            <option value="">Tous les quartiers</option>
            {neighborhoods.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <BudgetSlider />

        {tab === "OFF_MARKET" ? (
          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 rounded-md bg-espresso-deep px-5 py-3 text-sm font-semibold uppercase tracking-wide text-stone-travertine transition-colors hover:bg-black"
          >
            <Lock size={15} strokeWidth={1.5} />
            Accéder au catalogue privé
          </Link>
        ) : (
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-md bg-espresso-deep px-5 py-3 text-sm font-semibold uppercase tracking-wide text-stone-travertine transition-colors hover:bg-black"
          >
            <Search size={15} strokeWidth={1.5} />
            Rechercher
          </button>
        )}
      </form>
    </div>
  );
}
