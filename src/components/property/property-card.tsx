import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Bath,
  Ruler,
  MapPin,
  Building2,
  Home,
  Castle,
  Gem,
  LandPlot,
  Briefcase,
  Store,
  Warehouse,
} from "lucide-react";
import { formatPrice, formatSurface, propertyTypeLabels, transactionTypeLabels } from "@/lib/labels";
import { AvailabilityBadge } from "@/components/ui/status-badge";
import { Availability, PropertyType, TransactionType } from "@prisma/client";

const PROPERTY_TYPE_ICONS: Record<PropertyType, typeof Home> = {
  APARTMENT: Building2,
  HOUSE: Home,
  VILLA: Castle,
  RIAD: Gem,
  LAND: LandPlot,
  OFFICE: Briefcase,
  COMMERCIAL: Store,
  BUILDING: Warehouse,
};

export type PropertyCardData = {
  slug: string;
  title: string;
  price: number;
  currency: string;
  city: string;
  neighborhood: string | null;
  transactionType: TransactionType;
  propertyType: PropertyType;
  availability: Availability;
  surfaceArea: number | null;
  bedrooms: number | null;
  bathrooms: number | null;
  isNewDevelopment?: boolean;
  coverImage?: { url: string; altText: string | null } | null;
};

export function PropertyCard({ property }: { property: PropertyCardData }) {
  const notAvailable = property.availability !== "AVAILABLE";

  const isSale = property.transactionType === "SALE";
  const TypeIcon = PROPERTY_TYPE_ICONS[property.propertyType];

  return (
    <Link
      href={`/biens/${property.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-sand">
        {property.coverImage ? (
          <Image
            src={property.coverImage.url}
            alt={property.coverImage.altText || property.title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-charcoal-soft">
            Photo à venir
          </div>
        )}
        <span className="absolute left-3 top-3 flex gap-1.5">
          <span
            className={
              isSale
                ? "rounded bg-espresso-deep px-2.5 py-1 text-xs font-medium uppercase tracking-wide text-stone-travertine"
                : "rounded bg-white/95 px-2.5 py-1 text-xs font-medium uppercase tracking-wide text-charcoal"
            }
          >
            {transactionTypeLabels[property.transactionType]}
          </span>
          {property.isNewDevelopment && (
            <span className="rounded bg-stone-travertine px-2.5 py-1 text-xs font-medium uppercase tracking-wide text-charcoal">
              Projet neuf
            </span>
          )}
        </span>
        {notAvailable && (
          <span className="absolute right-3 top-3">
            <AvailabilityBadge availability={property.availability} />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <div>
          <p className="mb-1.5 flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-charcoal-soft">
            <MapPin size={12} strokeWidth={1.5} className="shrink-0" />
            {property.neighborhood ? `${property.neighborhood}, ` : ""}
            {property.city}
          </p>
          <p className="font-serif text-lg font-bold leading-snug text-charcoal line-clamp-2">
            {property.title}
          </p>
          <div className="mt-3 flex items-center gap-4 text-sm text-charcoal-soft">
            {property.bedrooms != null && (
              <span className="flex items-center gap-1">
                <BedDouble size={15} strokeWidth={1.5} /> {property.bedrooms}
              </span>
            )}
            {property.bathrooms != null && (
              <span className="flex items-center gap-1">
                <Bath size={15} strokeWidth={1.5} /> {property.bathrooms}
              </span>
            )}
            {property.surfaceArea != null && (
              <span className="flex items-center gap-1">
                <Ruler size={15} strokeWidth={1.5} /> {formatSurface(property.surfaceArea)}
              </span>
            )}
          </div>
        </div>

        <div className="-mx-5 -mb-5 flex flex-col gap-3 border-t border-border bg-stone-travertine/40 px-5 pb-5 pt-3">
          <div className="flex items-center justify-between gap-2">
            <p className="font-serif text-xl text-charcoal">
              {formatPrice(property.price, property.currency)}
              {property.transactionType === "RENT" && (
                <span className="text-sm text-charcoal-soft"> /mois</span>
              )}
            </p>
            <p className="flex items-center gap-1 text-xs text-charcoal-soft">
              <TypeIcon size={13} strokeWidth={1.5} /> {propertyTypeLabels[property.propertyType]}
            </p>
          </div>
          <span className="flex w-full items-center justify-between rounded-xl bg-espresso-deep px-4 py-3 text-xs font-semibold uppercase tracking-wide text-stone-travertine transition-colors group-hover:bg-black">
            Découvrir la propriété
            <ArrowRight size={16} strokeWidth={1.5} />
          </span>
        </div>
      </div>
    </Link>
  );
}
