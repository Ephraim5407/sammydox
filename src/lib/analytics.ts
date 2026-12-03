import { siteConfig } from "../config/site";

export type AnalyticsEventName =
  | "whatsapp_click"
  | "product_view"
  | "product_search"
  | "product_category_filter"
  | "wholesale_enquiry_click"
  | "supplier_enquiry_click"
  | "social_link_click";

export interface AnalyticsEventPayload {
  ctaType?: string;
  intent?: string;
  productSlug?: string;
  category?: string;
  platform?: string;
  hasQuery?: boolean;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Privacy-safe analytics abstraction.
 * Safely does nothing unless an owner-approved GA4 measurement ID is configured.
 * Never transmits phone numbers, names, message text, or PII.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  payload: AnalyticsEventPayload = {}
): void {
  if (!siteConfig.seo.ga4MeasurementId) {
    return;
  }

  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }
}
