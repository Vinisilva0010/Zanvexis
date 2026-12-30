import { SITE_URL, SITE_NAME, absoluteUrl } from "@/lib/seo";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#vinicius`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const AREA_SERVED = [
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "Brazil" },
];

const KNOWS_ABOUT = [
  "Smart contract security",
  "Trading bot development",
  "Solana",
  "Rust",
  "Go",
  "DeFi protocol engineering",
  "AI agents and workflow automation",
  "Backend security",
  "AI agent engineering",
];

export const organizationSchema = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/icon.png`,
  },
  image: `${SITE_URL}/og-default.png`,
  description:
    "Zanvexis is a crypto and AI engineering studio building AI agents, crypto security and trading systems for companies in the US and Brazil.",
  email: "zanvexistech@gmail.com",
  sameAs: ["https://br.linkedin.com/company/zanvexis"],
  foundingDate: "2024",
  founder: { "@id": PERSON_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressCountry: "BR",
  },
  areaServed: AREA_SERVED,
  knowsAbout: KNOWS_ABOUT,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "zanvexistech@gmail.com",
    url: `${SITE_URL}/contact`,
    availableLanguage: ["English", "Portuguese"],
  },
};

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Vinicius da Silva Pontual",
  alternateName: "Vinicius Pontual",
  url: `${SITE_URL}/profile-vinicius`,
  image: `${SITE_URL}/profile.png`,
  jobTitle: "Founder & Lead Systems Architect",
  worksFor: { "@id": ORGANIZATION_ID },
  nationality: { "@type": "Country", name: "Brazil" },
  knowsAbout: KNOWS_ABOUT,
  sameAs: [
    "https://github.com/Vinisilva0010",
    "https://www.linkedin.com/in/vinicius-pontual-dev",
  ],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": ORGANIZATION_ID },
};

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, personSchema, websiteSchema],
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbSchema(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

interface ServiceSchemaInput {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers?: string[];
}

export function serviceSchema({ name, description, path, serviceType, offers }: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(path)}#service`,
    name,
    description,
    url: absoluteUrl(path),
    serviceType,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: AREA_SERVED,
    ...(offers && offers.length > 0
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${name} capabilities`,
            itemListElement: offers.map((offer) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: offer },
            })),
          },
        }
      : {}),
  };
}
