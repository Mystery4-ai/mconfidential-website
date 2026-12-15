import { Tag, Building2, MapPin } from "lucide-react";
import { propertyTypeLabels } from "@/lib/labels";
import { sortedUniqueNeighborhoods } from "@/lib/neighborhoods";
import { BudgetFilter } from "./budget-filter";

export function HomeSearchForm({ cities }: { cities: string[] }) {
  const fieldClass =
    "w-full rounded-sm border border-border bg-ivory py-2.5 pl-9 pr-3.5 text-sm text-charcoal focus:outline-none focus:ring-1 focus:ring-olive focus:border-olive";
  const iconClass = "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-soft";
  const neighborhoods = sortedUniqueNeighborhoods();

  return (
    <form
      action="/biens"
      method="get"
      className="grid grid-cols-1 gap-3 border border-border bg-white/95 p-5 shadow-sm backdrop-blur sm:grid-cols-2 lg:grid-cols-3"
    >
      <div className="relative">
        <label htmlFor="transaction" className="sr-only">Transaction</label>
        <Tag size={16} strokeWidth={1.5} className={iconClass} />
        <select id="transaction" name="transaction" className={fieldClass} defaultValue="">
          <option value="">Acheter ou louer</option>
          <option value="SALE">Acheter</option>
          <option value="RENT">Louer</option>
        </select>
      </div>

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

      <BudgetFilter />

      <button
        type="submit"
        className="rounded-sm bg-charcoal px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:bg-olive"
      >
        Rechercher
      </button>
    </form>
  );
}
