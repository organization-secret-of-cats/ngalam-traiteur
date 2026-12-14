// Single source of truth for business details used by the UI, metadata,
// structured data (JSON-LD) and the sitemap. Edit here, not in components.

export const SITE_URL = "https://ngalamtraiteur.fr";

export const business = {
  name: "Ngalam Traiteur",
  founder: "Abou",
  foundingYear: 2004,
  email: "ndiayeaboubakry@gmail.com",
  phones: [
    { display: "+33 6 66 03 03 42", href: "tel:+33666030342", e164: "+33666030342" },
    { display: "+33 6 26 76 75 23", href: "tel:+33626767523", e164: "+33626767523" },
  ],
  address: {
    street: "4 Chemin des Princes",
    postalCode: "78870",
    city: "Bailly",
    department: "Yvelines",
    departmentCode: "78",
    region: "Île-de-France",
    country: "FR",
  },
  geo: { latitude: 48.8362401, longitude: 2.072829 },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=4+Chemin+des+Princes+78870+Bailly",
} as const;

// Service area: the whole Île-de-France region, by département.
// The first entry is the home département (Bailly is in the Yvelines).
export const serviceRegion = "Île-de-France";

export const serviceDepartments = [
  { name: "Yvelines", code: "78" },
  { name: "Paris", code: "75" },
  { name: "Hauts-de-Seine", code: "92" },
  { name: "Essonne", code: "91" },
  { name: "Val-d'Oise", code: "95" },
  { name: "Val-de-Marne", code: "94" },
  { name: "Seine-Saint-Denis", code: "93" },
  { name: "Seine-et-Marne", code: "77" },
];

// Optional: Google Search Console verification code (the "content" value of
// the meta tag Google gives you). Set it in .env as GOOGLE_SITE_VERIFICATION.
export const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;
