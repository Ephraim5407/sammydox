import { useEffect } from "react";
import { siteConfig } from "../config/site";
import { getCanonicalOrigin } from "../lib/seo";

export interface DocumentSeoOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: "website" | "product";
  keywords?: string;
  robots?: string;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>> | null;
}

function upsertMeta(
  attribute: "name" | "property",
  key: string,
  content: string
): void {
  if (!content) {
    return;
  }
  let element = document.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function upsertLink(rel: string, href: string): void {
  if (!href) {
    return;
  }
  let element = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }
  element.setAttribute("href", href);
}

/**
 * Synchronises page title, meta description, keywords, canonical link, Open Graph,
 * Twitter card metadata, and JSON-LD structured data (@graph or single schema).
 */
export function useDocumentTitle({
  title,
  description,
  path,
  ogImage,
  ogImageAlt,
  ogType = "website",
  keywords,
  robots = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  jsonLd = null,
}: DocumentSeoOptions): void {
  const normalizedJsonLd = Array.isArray(jsonLd)
    ? { "@context": "https://schema.org", "@graph": jsonLd }
    : jsonLd;
  const jsonLdString = normalizedJsonLd ? JSON.stringify(normalizedJsonLd) : "";

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);

    if (keywords) {
      upsertMeta("name", "keywords", keywords);
    }

    if (siteConfig.seo.gscVerification) {
      upsertMeta(
        "name",
        "google-site-verification",
        siteConfig.seo.gscVerification
      );
    }

    const origin = getCanonicalOrigin();
    const normalizedPath =
      path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
    const canonicalUrl = origin ? `${origin}${normalizedPath}` : "";
    const resolvedImage = ogImage || siteConfig.assets.logo;
    const ogImageUrl = origin ? `${origin}${resolvedImage}` : resolvedImage;
    const resolvedAlt = ogImageAlt || `${siteConfig.name} — ${title}`;

    if (canonicalUrl) {
      upsertLink("canonical", canonicalUrl);
      upsertMeta("property", "og:url", canonicalUrl);
    }

    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:locale", "en_NG");
    upsertMeta("property", "og:site_name", siteConfig.name);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:image", ogImageUrl);
    upsertMeta("property", "og:image:alt", resolvedAlt);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImageUrl);
    upsertMeta("name", "twitter:image:alt", resolvedAlt);

    const scriptId = "sammydox-structured-data";
    const existingScript = document.getElementById(scriptId);

    if (jsonLdString) {
      const script = existingScript || document.createElement("script");
      script.id = scriptId;
      script.setAttribute("type", "application/ld+json");
      script.textContent = jsonLdString;
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [title, description, path, ogImage, ogImageAlt, ogType, keywords, robots, jsonLdString]);
}
