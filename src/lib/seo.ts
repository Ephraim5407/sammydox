import { siteConfig } from "../config/site";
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
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "No. 13, Falola Street, Oke-Ira, Ilogbo, Oko-Afo, Badagry Expressway",
      addressLocality: "Oko-Afo",
      addressRegion: "Lagos State",
      addressCountry: "NG",
    },
  };

  if (origin) {
    data.url = origin;
    data.logo = `${origin}${siteConfig.assets.logo}`;
  }

  return data;
}

export function buildProductJsonLd(product: Product): Record<string, unknown> {
  const origin = getCanonicalOrigin();
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    category: product.category,
  };

  if (product.description || product.shortDescription) {
    data.description = product.description ?? product.shortDescription;
  }

  if (origin) {
    data.image = `${origin}${product.image}`;
    data.url = `${origin}/products/${product.slug}`;
  }

  return data;
}
