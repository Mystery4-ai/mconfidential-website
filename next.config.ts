import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    serverActions: {
      // Property/consultant photo uploads go through Server Actions; the 1MB
      // default is too small for real camera photos. This only lifts Next's
      // own cap: on Vercel a request body over 4.5 MB is refused before it
      // reaches Next, see src/lib/upload-limits.ts.
      bodySizeLimit: "25mb",
    },
    // The public site is force-dynamic so the server always re-renders with
    // fresh data, but the client-side router cache can still serve an
    // already-visited page from memory for up to 30s on normal link clicks
    // (only a full reload bypasses it). Disabling that window is what makes
    // backoffice edits show up immediately when navigating normally, not
    // just on a hard refresh.
    staleTimes: {
      dynamic: 0,
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // Blocks the admin login page and public forms from being framed
          // by another site for clickjacking. No legitimate same-origin
          // iframe usage exists — the site only embeds others (Google Maps,
          // Cal.com), never the reverse.
          { key: "X-Frame-Options", value: "DENY" },
          // Stops older browsers from re-interpreting a response (e.g. an
          // uploaded file served with an unexpected type) as something more
          // dangerous than its declared Content-Type.
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Full URLs (which can include the lead-gate unlock cookie's
          // associated path, or search filters) stay off third-party
          // referrer logs; same-origin navigation keeps the full path.
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // --- Redirects from the previous WordPress/Houzez site (mconfidential.ma) ---
      // Only real, content-bearing old URLs are mapped below. The old site also
      // had ~20 unused Houzez theme demo pages (layout-full-width, home-splash,
      // with-parallax, sample-page, fake "agent" bios, etc.) and empty category
      // archives — those never had real content or backlink value, so they're
      // deliberately left to 404 rather than redirected.

      // Listings kept their WordPress slug under the new /biens/ path.
      {
        source: "/property/:slug",
        destination: "/biens/:slug",
        permanent: true,
      },

      // Property type archives → equivalent filtered search on the new site.
      { source: "/property-type/appartement", destination: "/biens?type=APARTMENT", permanent: true },
      { source: "/property-type/maison", destination: "/biens?type=HOUSE", permanent: true },
      { source: "/property-type/villa", destination: "/biens?type=VILLA", permanent: true },
      { source: "/property-type/ryad", destination: "/biens?type=RIAD", permanent: true },
      { source: "/property-type/studio", destination: "/biens", permanent: true }, // no dedicated "studio" type on the new site

      // Real content pages → closest equivalent on the new site.
      { source: "/about-us", destination: "/agence", permanent: true },
      { source: "/a-propos-de-nous", destination: "/agence", permanent: true },
      { source: "/presentation", destination: "/agence", permanent: true },
      { source: "/our-agents", destination: "/agence", permanent: true },
      { source: "/vendre", destination: "/estimation", permanent: true },
      { source: "/contact-fr", destination: "/contact", permanent: true },
      { source: "/conciergerie", destination: "/agence", permanent: true }, // no dedicated page yet
      { source: "/actualites", destination: "/guides", permanent: true },
      { source: "/blog", destination: "/guides", permanent: true },

      // The 3 real blog posts have no matching article on the new site yet —
      // send them to the guides index rather than a mismatched specific guide.
      { source: "/honoraires-dagence-immobiliere-au-maroc-ce-quil-faut-savoir", destination: "/guides", permanent: true },
      { source: "/les-meilleures-ecoles-internationales-a-casablanca-dar-bouazza", destination: "/guides", permanent: true },
      { source: "/10-raisons-de-sexpatrier-au-maroc", destination: "/guides", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        // Photos uploaded through the backoffice (see src/lib/storage.ts).
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
      {
        // Seed property photos are hotlinked from the old WordPress site's
        // media library until real images are uploaded through the
        // backoffice. Using the sister domain confidentiel.ma, not
        // mconfidential.ma — the latter now points to this Vercel
        // deployment (domain migration), so it no longer serves the old
        // site's files; confidentiel.ma still points at that original host.
        protocol: "https",
        hostname: "confidentiel.ma",
        pathname: "/wp-content/uploads/**",
      },
      {
        // Listings hotlinked from the agency's Mubawab.ma portal import.
        protocol: "https",
        hostname: "www.mubawab-media.com",
      },
      {
        // Listings hotlinked from the agency's Nestpro CRM.
        protocol: "https",
        hostname: "nestpro.s3.eu-west-3.amazonaws.com",
      },
      {
        // Decorative (non-listing) imagery generated for the Stitch homepage
        // redesign — hero background, agency portrait, etc. Never used for
        // actual property photos, which stay on their own real hosts above.
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
