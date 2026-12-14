import { SITE_URL, business, serviceDepartments, serviceRegion } from "../config/site";
import { cityLandings, type Landing } from "../data/landings";
import { localePath, type Locale } from "../i18n/config";
import { getDictionary } from "../i18n/dictionaries";

// schema.org data for Google. Each page renders the business plus the nodes
// that describe that page (FAQ, breadcrumb, service).

export const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type Node = Record<string, unknown>;

const region: Node = { "@type": "State", name: serviceRegion };

function department(code: string): Node {
  const d = serviceDepartments.find((x) => x.code === code) ?? serviceDepartments[0];
  return { "@type": "AdministrativeArea", name: `${d.name} (${d.code})`, containedInPlace: region };
}

function cityNode(city: NonNullable<Landing["city"]>): Node {
  return {
    "@type": "City",
    name: city.name,
    postalCode: city.postalCode,
    containedInPlace: department(city.department === "Paris" ? "75" : "78"),
  };
}

export function businessNode(locale: Locale): Node {
  const t = getDictionary(locale);
  return {
    "@type": "FoodEstablishment",
    "@id": BUSINESS_ID,
    name: business.name,
    description: t.meta.description,
    url: SITE_URL,
    logo: `${SITE_URL}/logo_full.png`,
    image: [`${SITE_URL}/og-image.jpg`],
    telephone: business.phones[0].e164,
    email: business.email,
    foundingDate: String(business.foundingYear),
    founder: { "@type": "Person", name: business.founder },
    priceRange: "€€",
    servesCuisine: ["French", "Mediterranean", "Lebanese"],
    paymentAccepted: "Cash, Bank transfer",
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      postalCode: business.address.postalCode,
      addressRegion: business.address.region,
      addressCountry: business.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    hasMap: business.mapsUrl,
    contactPoint: business.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.e164,
      contactType: "customer service",
      availableLanguage: ["French", "English"],
    })),
    areaServed: [
      region,
      ...serviceDepartments.map((d) => department(d.code)),
      ...cityLandings.map((l) => cityNode(l.city!)),
    ],
    makesOffer: t.services.items.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.text },
    })),
  };
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: business.name,
    inLanguage: ["fr-FR", "en"],
    publisher: { "@id": BUSINESS_ID },
  };
}

export function faqNode(pageUrl: string, locale: Locale, items: { q: string; a: string }[]): Node {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbNode(items: { name: string; url: string }[]): Node {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function landingServiceNode(landing: Landing, locale: Locale, pageUrl: string): Node {
  const c = landing.content[locale];
  const areaServed = landing.city ? cityNode(landing.city) : region;

  return {
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: c.h1,
    description: c.description,
    serviceType: landing.serviceType ?? "Catering",
    url: pageUrl,
    image: `${SITE_URL}/photos/1/${landing.image}`,
    provider: { "@id": BUSINESS_ID },
    areaServed,
    inLanguage: locale,
  };
}

export function homeUrl(locale: Locale): string {
  return `${SITE_URL}${localePath(locale)}`;
}

export function JsonLd({ nodes }: { nodes: Node[] }) {
  return (
    <script
      type="application/ld+json"
      // Rendered in the initial HTML so crawlers see it without JS.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
