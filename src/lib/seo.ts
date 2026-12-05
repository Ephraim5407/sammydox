import { getConfiguredSocialLinks, siteConfig } from "../config/site";
import type { Product } from "../types/product";
import { sanitizeExternalUrl } from "./url";

export function getCanonicalOrigin(): string {
  const configured = sanitizeExternalUrl(siteConfig.websiteUrl);
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "";
}

export function buildOrganizationJsonLd(): Record<string, unknown> {
  const origin = getCanonicalOrigin();
  const sameAs = getConfiguredSocialLinks().map((item) => item.url);

  const data: Record<string, unknown> = {
    "@type": ["Organization", "WholesaleStore"],
    name: siteConfig.name,
    legalName: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.legal.principalActivitySummary,
    foundingDate: siteConfig.legal.registrationDate,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "CAC RC Number",
      value: siteConfig.legal.rcNumber,
    },
    email: siteConfig.contact.email,
    telephone: "+33645086172",
    areaServed: {
      "@type": "Country",
      name: "Nigeria",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "No. 13, Falola Street, Oke-Ira, Ilogbo, Oko-Afo, Badagry Expressway",
      addressLocality: "Oko-Afo",
      addressRegion: "Lagos State",
      addressCountry: "NG",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+33645086172",
        email: siteConfig.contact.email,
        areaServed: "NG",
        availableLanguage: ["English"],
      },
    ],
  };

  if (sameAs.length > 0) {
    data.sameAs = sameAs;
  }

  if (origin) {
    data["@id"] = `${origin}/#organization`;
    data.url = origin;
    data.logo = {
      "@type": "ImageObject",
      url: `${origin}${siteConfig.assets.logo}`,
    };
    data.image = `${origin}/images/foton-view-c2-front.jpg`;
  }

  return data;
}

export function buildWebSiteJsonLd(): Record<string, unknown> {
  const origin = getCanonicalOrigin();
  const data: Record<string, unknown> = {
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    inLanguage: "en-NG",
  };

  if (origin) {
    data["@id"] = `${origin}/#website`;
    data.url = origin;
    data.publisher = { "@id": `${origin}/#organization` };
    data.potentialAction = {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${origin}/products?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    };
  }

  return data;
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
): Record<string, unknown> {
  const origin = getCanonicalOrigin();
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: origin ? `${origin}${item.path}` : item.path,
    })),
  };
}

export function buildItemListJsonLd(
  products: Product[]
): Record<string, unknown> {
  const origin = getCanonicalOrigin();
  return {
    "@type": "ItemList",
    name: `${siteConfig.shortName} Product Catalogue`,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: product.name,
      url: origin
        ? `${origin}/products/${product.slug}`
        : `/products/${product.slug}`,
      image: origin ? `${origin}${product.image}` : product.image,
    })),
  };
}

export function buildProductJsonLd(product: Product): Record<string, unknown> {
  const origin = getCanonicalOrigin();
  const images =
    product.gallery && product.gallery.length > 0
      ? product.gallery.map((g) => (origin ? `${origin}${g.src}` : g.src))
      : [origin ? `${origin}${product.image}` : product.image];

  const data: Record<string, unknown> = {
    "@type": "Product",
    name: product.name,
    category: product.category,
    image: images,
    brand: {
      "@type": "Brand",
      name: siteConfig.shortName,
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "NGN",
      url: origin
        ? `${origin}/products/${product.slug}`
        : `/products/${product.slug}`,
      seller: origin
        ? { "@id": `${origin}/#organization` }
        : { "@type": "Organization", name: siteConfig.name },
    },
  };

  if (product.description || product.shortDescription) {
    data.description = product.description ?? product.shortDescription;
  }

  if (origin) {
    data.url = `${origin}/products/${product.slug}`;
  }

  return data;
}

export function buildFaqJsonLd(
  faqs: Array<{ question: string; answer: string }>
): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildVideoObjectsJsonLd(): Array<Record<string, unknown>> {
  const origin = getCanonicalOrigin() || "https://www.sammydox.com";
  const videos = [
    {
      name: "SAT Passenger Tricycle (Keke) Walkaround Inspection — Sammydox Nigeria",
      description:
        "Walkaround video of yellow SAT passenger tricycle (Keke) imported by Sammydox Resources Nigeria Limited showing windshield, canopy, and passenger cabin.",
      contentUrl: `${origin}/videos/keke-inspection-1.mp4`,
      thumbnailUrl: `${origin}/images/sat-passenger-tricycle-yellow-factory.jpg`,
    },
    {
      name: "Yellow SAT Passenger Tricycle Factory Floor Inspection",
      description:
        "Factory floor quality inspection and cabin check of commercial yellow SAT passenger tricycles before shipment to Nigeria.",
      contentUrl: `${origin}/videos/keke-inspection-2.mp4`,
      thumbnailUrl: `${origin}/images/sat-passenger-tricycle-warehouse.jpg`,
    },
    {
      name: "Warehouse Fleet & Commercial Tricycle Stock Lineup",
      description:
        "Warehouse lineup of yellow SAT passenger tricycles and cargo tricycles available for wholesale, fleet, and retail buyers in Nigeria.",
      contentUrl: `${origin}/videos/keke-inspection-3.mp4`,
      thumbnailUrl: `${origin}/images/sat-passenger-tricycle-warehouse.jpg`,
    },
    {
      name: "Commercial SAT Tricycle Mobility & Body Finish Demo",
      description:
        "Detailed commercial demonstration of yellow SAT passenger tricycle body panels, tyres, and canopy build.",
      contentUrl: `${origin}/videos/keke-inspection-4.mp4`,
      thumbnailUrl: `${origin}/images/sat-passenger-tricycle-yellow-factory.jpg`,
    },
  ];

  return videos.map((v) => ({
    "@type": "VideoObject",
    name: v.name,
    description: v.description,
    thumbnailUrl: [v.thumbnailUrl],
    contentUrl: v.contentUrl,
    uploadDate: "2026-12-05T00:00:00+01:00",
    publisher: { "@id": `${origin}/#organization` },
  }));
}
