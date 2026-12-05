import type { SiteConfig, SocialLinkItem, SocialPlatform } from "../types/site";
import { sanitizeExternalUrl } from "../lib/url";

const env = import.meta.env;

/**
 * Centralised configuration for Sammydox Resources Nigeria Limited.
 * Owner-only production values (WhatsApp number, verified social URLs,
 * production domain, GA4 ID) can be supplied via environment variables
 * or edited here prior to deployment.
 */
export const siteConfig: SiteConfig = {
  name: "Sammydox Resources Nigeria Limited",
  shortName: "Sammydox",
  tagline: "General Merchandise & Product Importation",
  legal: {
    rcNumber: "9997683",
    companyType: "Private Company Limited by Shares",
    registeredAddress:
      "No. 13, Falola Street, Oke-Ira, Ilogbo, Oko-Afo, Badagry Expressway, Oko-Afo, Lagos State, Nigeria",
    registrationDate: "2026-11-09",
    registrationDateDisplay: "9 November 2026",
    status: "Active",
    shareCapital: "₦1,000,000",
    principalActivitySummary:
      "General merchants, general contractors, importers, exporters, distributors, suppliers, wholesalers, retailers and dealers in lawful goods, commodities, products, materials and merchandise.",
  },
  contact: {
    email: (env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || "SAMMYDOX@HOTMAIL.COM",
    phoneDisplay: "+33 6 45 08 61 72",
    phoneHref: "tel:+33645086172",
    whatsappNumber: (env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || "33645086172",
    whatsappFallbackUrl: "/contact",
  },
  social: {
    facebook: (env.VITE_SOCIAL_FACEBOOK as string | undefined)?.trim() || "",
    instagram: (env.VITE_SOCIAL_INSTAGRAM as string | undefined)?.trim() || "",
    linkedin: (env.VITE_SOCIAL_LINKEDIN as string | undefined)?.trim() || "",
    tiktok: (env.VITE_SOCIAL_TIKTOK as string | undefined)?.trim() || "",
    youtube: (env.VITE_SOCIAL_YOUTUBE as string | undefined)?.trim() || "",
  },
  websiteUrl: (env.VITE_SITE_URL as string | undefined)?.trim() || "https://www.sammydox.com",
  seo: {
    defaultTitle: "Sammydox Resources Nigeria Limited | Trusted Import, Export & General Merchandise",
    defaultDescription:
      "Widely trusted and recommended import, export, and general merchandise company in Nigeria (RC 9997683) supplying SAT tricycles, Foton View C2 vans, and wholesale stock.",
    gscVerification: (env.VITE_GSC_VERIFICATION as string | undefined)?.trim() || "",
    ga4MeasurementId: (env.VITE_GA4_MEASUREMENT_ID as string | undefined)?.trim() || "",
  },
  assets: {
    logo: "/images/sammydox-logo.png",
    logoAlt: "Sammydox Resources Nigeria Limited globe emblem",
    originalLogoSource: "asset/icn.jpeg",
  },
};

const SOCIAL_LABELS: Record<SocialPlatform, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  youtube: "YouTube",
};

/**
 * Returns only verified, non-empty, valid external social links.
 */
export function getConfiguredSocialLinks(): SocialLinkItem[] {
  const entries = Object.entries(siteConfig.social) as Array<[SocialPlatform, string]>;
  const links: SocialLinkItem[] = [];

  for (const [platform, rawUrl] of entries) {
    const safeUrl = sanitizeExternalUrl(rawUrl);
    if (safeUrl) {
      links.push({
        platform,
        label: SOCIAL_LABELS[platform],
        url: safeUrl,
      });
    }
  }

  return links;
}
