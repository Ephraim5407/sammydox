export type SocialPlatform =
  | "facebook"
  | "instagram"
  | "linkedin"
  | "tiktok"
  | "youtube";

export interface SocialLinkItem {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface NavItem {
  label: string;
  to: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  legal: {
    rcNumber: string;
    companyType: string;
    registeredAddress: string;
    registrationDate: string;
    registrationDateDisplay: string;
    status: string;
    shareCapital: string;
    principalActivitySummary: string;
  };
  contact: {
    email: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappNumber: string;
    whatsappFallbackUrl: string;
  };
  social: Record<SocialPlatform, string>;
  websiteUrl: string;
  seo: {
    defaultTitle: string;
    defaultDescription: string;
    gscVerification: string;
    ga4MeasurementId: string;
  };
  assets: {
    logo: string;
    logoAlt: string;
    originalLogoSource: string;
  };
}
