"use client";

import { useState } from "react";
import { PropertyCard, PropertyCardData } from "./property-card";

const FILTERS = [
  { value: "all", label: "Tous" },
  { value: "SALE", label: "À vendre" },
  { value: "RENT", label: "À louer" },
] as const;

export function FeaturedPropertiesGrid({ properties }: { properties: PropertyCardData[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["value"]>("all");
  const visible = properties.filter((p) => filter === "all" || p.transactionType === filter);

  return (
    <div>
      <div className="mb-6 flex w-fit gap-1 rounded-lg bg-stone-travertine p-1">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            onClick={() => setFilter(f.value)}
            className={
              filter === f.value
                ? "rounded bg-espresso-deep px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-stone-travertine"
                : "rounded px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-charcoal-soft hover:text-charcoal"
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((property) => (
          <PropertyCard key={property.slug} property={property} />
        ))}
      </div>
    </div>
  );
}
