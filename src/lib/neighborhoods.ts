/**
 * Curated directory of real neighborhoods the agency operates in, grouped by
 * city. Sourced from the agency's own neighborhood taxonomy on the live
 * site (most Casablanca entries, plus Guéliz/Hivernage/Agdal/Médina/etc. for
 * Marrakech), extended with well-known Marrakech villa routes/areas not yet
 * in that taxonomy (Route de l'Ourika, Targa, Amelkis, Route d'Amizmiz).
 *
 * Independent of which neighborhoods currently have published listings —
 * used for search filters and the homepage directory so the full coverage
 * area is discoverable and indexable even before every area has inventory.
 */
export const neighborhoodDirectory: { city: string; neighborhoods: string[] }[] = [
  {
    city: "Casablanca",
    neighborhoods: [
      "Anfa",
      "Ain Diab",
      "Ain Diab Extension",
      "Racine",
      "Gauthier",
      "Maarif",
      "Bourgogne",
      "CIL",
      "Casanearshore",
      "Sidi Belyout",
      "Bouskoura",
      "Casablanca Finance City (CFC)",
      "Roches Noires",
      "Longchamps",
      "Oasis",
      "Palmier",
      "Tamaris 1",
    ],
  },
  {
    city: "Dar Bouazza",
    neighborhoods: ["Dar Bouazza", "Tamaris 2", "Marina Blanca"],
  },
  {
    city: "Marrakech",
    neighborhoods: [
      "Guéliz",
      "Hivernage",
      "Agdal",
      "La Palmeraie Ennakhil",
      "Targa",
      "Route de l’Ourika",
      "Route de Fès",
      "Route d’Amizmiz",
      "Amelkis",
      "Médina",
      "Bab Doukkala",
      "Mouassine",
      "Kasbah",
    ],
  },
];

export function allNeighborhoods() {
  return neighborhoodDirectory.flatMap((g) => g.neighborhoods);
}

// A flat, deduplicated, alphabetized list for the filter dropdowns — the
// city-grouped optgroups used to surface the same neighborhood name twice
// when it legitimately belonged to more than one city group (e.g. "Dar
// Bouazza" under both the Casablanca and Dar Bouazza groups), which looked
// like a data bug in the <select>. A flat list sidesteps that entirely and
// is simpler to scan on mobile. The city/neighborhood directory pages still
// use the grouped structure above, where the city association matters.
export function sortedUniqueNeighborhoods() {
  return [...new Set(allNeighborhoods())].sort((a, b) => a.localeCompare(b, "fr"));
}
