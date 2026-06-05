import type { Metadata } from "next";
import {
  OWNER_EMAIL,
  OWNER_NAME,
  OWNER_PHONE,
  SERVICES,
} from "@/lib/site";

/** Public site URL — set NEXT_PUBLIC_SITE_URL in production (no trailing slash). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://handybrit.com";

export const SITE_NAME = "Handy Brit";

export const SITE_TAGLINE = "Handyman services";

/** Service area shown on the site and in structured data. */
export const SERVICE_AREA =
  process.env.NEXT_PUBLIC_SERVICE_AREA?.trim() || "Marin";

/** e.g. "in Marin" — reads naturally in sentences */
export const IN_SERVICE_AREA = `in ${SERVICE_AREA}`;

export function getMetadataBase(): URL {
  try {
    return new URL(SITE_URL);
  } catch {
    return new URL("http://localhost:3000");
  }
}

const DEFAULT_DESCRIPTION = `Professional handyman services ${IN_SERVICE_AREA}. ${OWNER_NAME} handles repairs, plumbing, mounting, electrical basics, computer help, and smart home setup. Request a free quote.`;

export const DEFAULT_OG_IMAGE = "/Headshot.png";

export function absoluteUrl(path: string): string {
  const base = SITE_URL.replace(/\/$/, "");
  return path.startsWith("http") ? path : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetaOptions = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetaOptions): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = absoluteUrl(DEFAULT_OG_IMAGE);

  const defaultKeywords = [
    "handyman",
    "home repairs",
    SERVICE_AREA,
    SITE_NAME,
    OWNER_NAME,
    ...SERVICES.map((s) => s.title.toLowerCase()),
  ];

  return {
    title: path === "/" ? title : { absolute: title },
    description,
    keywords: [...new Set([...defaultKeywords, ...keywords])],
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1023,
          height: 1134,
          alt: `${OWNER_NAME}, owner of ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export const homeMetadata = buildPageMetadata({
  title: `${SITE_NAME} | Handyman Services in ${SERVICE_AREA}`,
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

export const galleryMetadata = buildPageMetadata({
  title: `Gallery & Reviews | ${SITE_NAME}`,
  description: `See completed handyman projects and customer reviews for ${SITE_NAME} ${IN_SERVICE_AREA}. Photos of repairs, plumbing, mounting, and more.`,
  path: "/gallery",
  keywords: ["handyman gallery", "customer reviews", "before and after"],
});

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    image: absoluteUrl(DEFAULT_OG_IMAGE),
    telephone: OWNER_PHONE,
    email: OWNER_EMAIL,
    areaServed: {
      "@type": "Place",
      name: SERVICE_AREA,
    },
    founder: {
      "@type": "Person",
      name: OWNER_NAME,
      jobTitle: "Owner",
    },
    priceRange: "$$",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Handyman services",
      itemListElement: SERVICES.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          provider: { "@id": `${SITE_URL}/#business` },
          areaServed: SERVICE_AREA,
        },
      })),
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: OWNER_PHONE,
      email: OWNER_EMAIL,
      contactType: "customer service",
      areaServed: SERVICE_AREA,
      availableLanguage: "English",
    },
    sameAs: [],
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#business` },
  };
}

