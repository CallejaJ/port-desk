// Public URL of the site. Override with NEXT_PUBLIC_SITE_URL when a custom domain is used.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://incoterms2020.vercel.app").replace(/\/$/, "");

export const SITE_NAME = "PortDesk";
// Brand split for the header: the second part is painted in --accent.
export const BRAND = { lead: "Port", accent: "Desk" };
export const VERSION = "0.2.0";
export const AUTHOR = { name: "Jorge Calleja", url: "https://jorgecalleja.dev" };

// Geographic focus for local and generative search (Málaga, Andalucía, Spain).
export const GEO = {
  region: "ES-AN",
  placename: "Málaga",
  latitude: 36.7213,
  longitude: -4.4214,
};

/** Date the regulatory content was last reviewed against official sources. */
export const CONTENT_REVIEWED = "2026-12-20";
