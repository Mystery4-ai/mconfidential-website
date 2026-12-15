import type { Metadata } from "next";
import {
  searchProperties,
  getDistinctCities,
  buildBiensQueryString,
  PropertySearchParams,
  AmenityKey,
  AMENITY_LABELS,
  SortOption,
} from "@/lib/properties";
import { PropertyCard } from "@/components/property/property-card";
import { FilterBar } from "@/components/property/filter-bar";
import { Pagination } from "@/components/ui/pagination";
import { Container } from "@/components/layout/container";
import { PropertyType, TransactionType } from "@prisma/client";
import { jsonLdScript, propertyListJsonLd } from "@/lib/json-ld";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mconfidential.ma";
const SORT_OPTIONS: SortOption[] = ["recent", "price_asc", "price_desc"];

type RawParams = Record<string, string | string[] | undefined>;

function parseParams(raw: RawParams): PropertySearchParams {
  const str = (key: string) => (Array.isArray(raw[key]) ? raw[key][0] : raw[key]) || "";
  const list = (key: string) => (Array.isArray(raw[key]) ? raw[key] : raw[key] ? [raw[key]] : []);

  const transaction = str("transaction");
  const type = str("type");
  const sort = str("sort");
  const page = parseInt(str("page"), 10);
  const amenities = list("amenities").filter(
    (a): a is AmenityKey => a !== undefined && a in AMENITY_LABELS
  );

  return {
    transaction: (["SALE", "RENT"] as const).includes(transaction as TransactionType)
      ? (transaction as TransactionType)
      : undefined,
    type: Object.keys(PropertyType as unknown as Record<string, string>).includes(type)
      ? (type as PropertyType)
      : undefined,
    city: str("city") || undefined,
    neighborhood: str("neighborhood") || undefined,
    minPrice: str("minPrice") ? Number(str("minPrice")) : undefined,
    maxPrice: str("maxPrice") ? Number(str("maxPrice")) : undefined,
    minSurface: str("minSurface") ? Number(str("minSurface")) : undefined,
    maxSurface: str("maxSurface") ? Number(str("maxSurface")) : undefined,
    bedrooms: str("bedrooms") ? Number(str("bedrooms")) : undefined,
    amenities: amenities.length > 0 ? amenities : undefined,
    // "recent" is the default order, so it's treated as "no sort param" —
    // keeps /biens and /biens?sort=recent from being two different URLs for
    // what is otherwise identical content.
    sort: SORT_OPTIONS.includes(sort as SortOption) && sort !== "recent" ? (sort as SortOption) : undefined,
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<RawParams>;
}): Promise<Metadata> {
  const params = parseParams(await searchParams);
  const parts = [
    params.transaction === "RENT" ? "À louer" : params.transaction === "SALE" ? "À vendre" : "Biens",
    [params.neighborhood, params.city].filter(Boolean).join(", "),
  ].filter(Boolean);

  return {
    title: parts.join(" à "),
    description:
      "Parcourez les biens immobiliers disponibles à la vente et à la location avec M. Confidential, agence premium à Casablanca et Dar Bouazza.",
    alternates: {
      canonical: `/biens${buildBiensQueryString(params, false)}`,
    },
  };
}

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams: Promise<RawParams>;
}) {
  const raw = await searchParams;
  const params = parseParams(raw);
  const [{ items, total, page, pageCount }, cities] = await Promise.all([
    searchProperties(params),
    getDistinctCities(),
  ]);

  const buildHref = (p: number) => `/biens${buildBiensQueryString({ ...params, page: p })}`;

  return (
    <Container className="py-12">
      {items.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(propertyListJsonLd(items, SITE_URL)) }}
        />
      )}

      <div className="mb-8">
        <h1 className="font-serif text-3xl">Nos biens</h1>
        <p className="mt-2 text-sm text-charcoal-soft">
          {total} bien{total > 1 ? "s" : ""} disponible{total > 1 ? "s" : ""}
        </p>
      </div>

      <div className="lg:grid lg:grid-cols-[1fr_300px] lg:items-start lg:gap-10">
        {/* `order-*` utilities only take effect inside a flex/grid container,
            and this wrapper is only `grid` from `lg:` up — below that it's
            plain block flow, where children render in source order
            regardless of `order` classes. So this has to come FIRST in the
            JSX (filter above the grid, collapsed by default on mobile) and
            get pushed to the right only at `lg:` via `lg:order-2`, rather
            than relying on `order-1`/`order-2` to do that job everywhere. */}
        <div className="mb-10 lg:sticky lg:top-24 lg:order-2 lg:mb-0">
          <FilterBar cities={cities} current={params} />
        </div>

        <div className="lg:order-1">
          {items.length === 0 ? (
            <p className="py-16 text-center text-charcoal-soft">
              Aucun bien ne correspond à ces critères. Essayez d’élargir votre recherche.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((property) => (
                <PropertyCard key={property.slug} property={property} />
              ))}
            </div>
          )}

          <Pagination page={page} pageCount={pageCount} buildHref={buildHref} />
        </div>
      </div>
    </Container>
  );
}
