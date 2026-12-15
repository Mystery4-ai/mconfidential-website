"use client";

import Link from "next/link";
import {
  X,
  Tag,
  Building2,
  MapPin,
  BedDouble,
  Banknote,
  Ruler,
  ArrowUpDown,
  Waves,
  Trees,
  Sun,
  SquareParking,
  Snowflake,
  Sofa,
  SlidersHorizontal,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { propertyTypeLabels, formatPrice, formatSurface } from "@/lib/labels";
import { sortedUniqueNeighborhoods } from "@/lib/neighborhoods";
import { PropertySearchParams, AMENITY_LABELS, AmenityKey, buildBiensQueryString } from "@/lib/properties";

const fieldClass =
  "w-full rounded-sm border border-border bg-ivory py-2.5 pl-9 pr-3 text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-olive focus:border-olive";

const iconClass = "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-soft";

const AMENITY_ICONS: Record<AmenityKey, typeof Waves> = {
  pool: Waves,
  garden: Trees,
  terrace: Sun,
  parking: SquareParking,
  ac: Snowflake,
  furnished: Sofa,
};

type Chip = { label: string; removeHref: string };

// Each chip clears only its own criterion, independently of the others —
// e.g. removing the city chip leaves a neighborhood chip (if any) exactly
// as visible and in control as it already was, rather than silently
// cascading a second change the visitor didn't ask for.
function buildActiveFilterChips(current: PropertySearchParams): Chip[] {
  const hrefWithout = (overrides: Partial<PropertySearchParams>) =>
    `/biens${buildBiensQueryString({ ...current, ...overrides, page: undefined })}`;

  const chips: Chip[] = [];

  if (current.transaction) {
    chips.push({
      label: current.transaction === "SALE" ? "À vendre" : "À louer",
      removeHref: hrefWithout({ transaction: undefined }),
    });
  }
  if (current.type) {
    chips.push({ label: propertyTypeLabels[current.type], removeHref: hrefWithout({ type: undefined }) });
  }
  if (current.city) {
    chips.push({ label: current.city, removeHref: hrefWithout({ city: undefined }) });
  }
  if (current.neighborhood) {
    chips.push({ label: current.neighborhood, removeHref: hrefWithout({ neighborhood: undefined }) });
  }
  if (current.bedrooms) {
    chips.push({ label: `${current.bedrooms}+ chambres`, removeHref: hrefWithout({ bedrooms: undefined }) });
  }
  if (current.minPrice || current.maxPrice) {
    const label =
      current.minPrice && current.maxPrice
        ? `${formatPrice(current.minPrice)} – ${formatPrice(current.maxPrice)}`
        : current.minPrice
          ? `Dès ${formatPrice(current.minPrice)}`
          : `Jusqu’à ${formatPrice(current.maxPrice!)}`;
    chips.push({ label, removeHref: hrefWithout({ minPrice: undefined, maxPrice: undefined }) });
  }
  if (current.minSurface || current.maxSurface) {
    const label =
      current.minSurface && current.maxSurface
        ? `${formatSurface(current.minSurface)} – ${formatSurface(current.maxSurface)}`
        : current.minSurface
          ? `Dès ${formatSurface(current.minSurface)}`
          : `Jusqu’à ${formatSurface(current.maxSurface)}`;
    chips.push({ label, removeHref: hrefWithout({ minSurface: undefined, maxSurface: undefined }) });
  }
  for (const a of current.amenities ?? []) {
    chips.push({
      label: AMENITY_LABELS[a],
      removeHref: hrefWithout({ amenities: (current.amenities ?? []).filter((x) => x !== a) }),
    });
  }

  return chips;
}

function FilterFields({ cities, current }: { cities: string[]; current: PropertySearchParams }) {
  const neighborhoods = sortedUniqueNeighborhoods();

  return (
    <>
      <div className="relative">
        <Tag size={16} strokeWidth={1.5} className={iconClass} />
        <select name="transaction" defaultValue={current.transaction ?? ""} className={fieldClass}>
          <option value="">Acheter ou louer</option>
          <option value="SALE">Acheter</option>
          <option value="RENT">Louer</option>
        </select>
      </div>

      <div className="relative">
        <Building2 size={16} strokeWidth={1.5} className={iconClass} />
        <select name="type" defaultValue={current.type ?? ""} className={fieldClass}>
          <option value="">Tous types</option>
          {Object.entries(propertyTypeLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="relative">
        <MapPin size={16} strokeWidth={1.5} className={iconClass} />
        <select name="city" defaultValue={current.city ?? ""} className={fieldClass}>
          <option value="">Toutes les villes</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      <div className="relative">
        <MapPin size={16} strokeWidth={1.5} className={iconClass} />
        <select name="neighborhood" defaultValue={current.neighborhood ?? ""} className={fieldClass}>
          <option value="">Tous les quartiers</option>
          {neighborhoods.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </div>

      <div className="relative">
        <BedDouble size={16} strokeWidth={1.5} className={iconClass} />
        <select name="bedrooms" defaultValue={current.bedrooms?.toString() ?? ""} className={fieldClass}>
          <option value="">Chambres (min.)</option>
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}+
            </option>
          ))}
        </select>
      </div>

      <div className="relative">
        <Banknote size={16} strokeWidth={1.5} className={iconClass} />
        <input
          type="number"
          name="minPrice"
          placeholder="Prix min."
          defaultValue={current.minPrice ?? ""}
          className={fieldClass}
        />
      </div>
      <div className="relative">
        <Banknote size={16} strokeWidth={1.5} className={iconClass} />
        <input
          type="number"
          name="maxPrice"
          placeholder="Prix max."
          defaultValue={current.maxPrice ?? ""}
          className={fieldClass}
        />
      </div>

      <div className="relative">
        <Ruler size={16} strokeWidth={1.5} className={iconClass} />
        <input
          type="number"
          name="minSurface"
          placeholder="Surface min. (m²)"
          defaultValue={current.minSurface ?? ""}
          className={fieldClass}
        />
      </div>
      <div className="relative">
        <Ruler size={16} strokeWidth={1.5} className={iconClass} />
        <input
          type="number"
          name="maxSurface"
          placeholder="Surface max. (m²)"
          defaultValue={current.maxSurface ?? ""}
          className={fieldClass}
        />
      </div>

      <div className="relative">
        <ArrowUpDown size={16} strokeWidth={1.5} className={iconClass} />
        <select name="sort" defaultValue={current.sort ?? "recent"} className={fieldClass}>
          <option value="recent">Plus récents</option>
          <option value="price_asc">Prix croissant</option>
          <option value="price_desc">Prix décroissant</option>
        </select>
      </div>

      <div className="col-span-1 flex flex-wrap items-center gap-x-4 gap-y-2 py-1 sm:col-span-2">
        {(Object.entries(AMENITY_LABELS) as [AmenityKey, string][]).map(([value, label]) => {
          const Icon = AMENITY_ICONS[value];
          return (
            <label key={value} className="flex items-center gap-1.5 text-sm text-charcoal">
              <input
                type="checkbox"
                name="amenities"
                value={value}
                defaultChecked={current.amenities?.includes(value)}
                className="accent-olive"
              />
              <Icon size={15} strokeWidth={1.5} className="text-charcoal-soft" />
              {label}
            </label>
          );
        })}
      </div>

      <button
        type="submit"
        className="col-span-1 bg-charcoal px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-olive sm:col-span-2"
      >
        Appliquer les filtres
      </button>
    </>
  );
}

export function FilterBar({
  cities,
  current,
}: {
  cities: string[];
  current: PropertySearchParams;
}) {
  const router = useRouter();
  const chips = buildActiveFilterChips(current);

  // A plain HTML form submits every field, even empty ones, producing URLs
  // like /biens?transaction=&type=&city=&...&amenities=pool — correct but
  // unshareable for a site whose main lead channel is pasting links into
  // WhatsApp. Builds the same navigation with only the fields actually set,
  // falling back to the native GET submit (still correct, just untidy) if
  // JS doesn't run.
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const qs = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      if (typeof value !== "string" || value.trim() === "") continue;
      if (key === "sort" && value === "recent") continue;
      qs.append(key, value);
    }
    const s = qs.toString();
    router.push(s ? `/biens?${s}` : "/biens");
  }

  return (
    <div>
      {chips.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-2">
          {chips.map((chip) => (
            <Link
              key={chip.label}
              href={chip.removeHref}
              className="flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-xs text-charcoal transition-colors hover:border-charcoal"
            >
              {chip.label}
              <X size={13} strokeWidth={1.5} className="text-charcoal-soft" />
            </Link>
          ))}
        </div>
      )}

      {/* Mobile/tablet: a compact icon-only trigger (not a full-width bar) —
          collapsed by default behind a native <details> toggle. Entirely
          absent at the lg breakpoint (not just visually hidden) — modern
          Chrome hides closed <details> content via an internal
          content-visibility mechanism that a CSS `display` override on a
          child can't undo, so a single "force open past lg" trick doesn't
          work. Desktop gets its own always-visible sidebar copy below. */}
      <details className="lg:hidden">
        <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-sm border border-border bg-white px-3 py-2.5">
          <SlidersHorizontal size={18} strokeWidth={1.5} className="text-charcoal" />
          <span className="sr-only">Filtrer les biens</span>
          {chips.length > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-charcoal text-xs font-medium text-ivory">
              {chips.length}
            </span>
          )}
        </summary>
        <form
          key={`mobile-${JSON.stringify(current)}`}
          action="/biens"
          method="get"
          onSubmit={handleSubmit}
          className="mt-2 grid grid-cols-1 gap-3 border border-border bg-white/40 p-5 sm:grid-cols-2"
        >
          <FilterFields cities={cities} current={current} />
        </form>
      </details>

      {/* Desktop: always-visible sidebar, single column (narrow fixed-width
          column set by the page layout), per request to move the filter off
          the full-width bar and onto the right side. */}
      <form
        key={`desktop-${JSON.stringify(current)}`}
        action="/biens"
        method="get"
        onSubmit={handleSubmit}
        className="hidden grid-cols-1 gap-3 border border-border bg-white/40 p-5 lg:grid"
      >
        <FilterFields cities={cities} current={current} />
      </form>
    </div>
  );
}
