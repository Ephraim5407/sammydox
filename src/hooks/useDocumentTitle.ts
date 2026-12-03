import { useEffect } from "react";
import { siteConfig } from "../config/site";
import { getCanonicalOrigin } from "../lib/seo";

export interface DocumentSeoOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  robots?: string;
  jsonLd?: Record<string, unknown> | null;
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
 * Synchronises page title, meta description, canonical link, Open Graph,
 * Twitter card metadata, and optional JSON-LD structured data.
 */
export function useDocumentTitle({
  title,
  description,
  path,
  ogImage,
  robots = "index, follow",
  jsonLd = null,
}: DocumentSeoOptions): void {
  const jsonLdString = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);

    if (siteConfig.seo.gscVerification) {
      upsertMeta(
        "name",
        "google-site-verification",
        siteConfig.seo.gscVerification
      );
    }

    const origin = getCanonicalOrigin();
    const canonicalUrl = origin ? `${origin}${path}` : "";
    const resolvedImage = ogImage || siteConfig.assets.logo;
    const ogImageUrl = origin ? `${origin}${resolvedImage}` : resolvedImage;

    if (canonicalUrl) {
      upsertLink("canonical", canonicalUrl);
      upsertMeta("property", "og:url", canonicalUrl);
    }

    upsertMeta("property", "og:type", "website");
    upsertMeta("property", "og:site_name", siteConfig.name);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:image", ogImageUrl);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", ogImageUrl);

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
  }, [title, description, path, ogImage, robots, jsonLdString]);
}
