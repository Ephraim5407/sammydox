import { siteConfig } from "../config/site";
import { buildMailtoUrl } from "./url";

export type EnquiryIntent =
  | "general"
  | "product"
  | "wholesale"
  | "distribution"
  | "supplier";

export function getCleanWhatsAppDigits(): string {
  const raw = siteConfig.contact.whatsappNumber;
  if (!raw) {
    return "";
  }
  return raw.replace(/\D/g, "");
}

export function isWhatsAppConfigured(): boolean {
  return getCleanWhatsAppDigits().length >= 10;
}

export function buildWhatsAppMessage(
  intent: EnquiryIntent,
  productName?: string
): string {
  switch (intent) {
    case "product":
      return productName
        ? `Hello Sammydox, I am interested in ${productName}. Please share the available details, price and purchasing process.`
        : "Hello Sammydox, I am interested in one of your products. Please share the available details, price and purchasing process.";
    case "wholesale":
      return "Hello Sammydox, I am interested in wholesale supply. Please share your available products and the requirements for bulk purchases.";
    case "distribution":
      return "Hello Sammydox, I would like to discuss a distribution opportunity. Please share more information about your supply arrangements.";
    case "supplier":
      return "Hello Sammydox, I am a supplier/manufacturer interested in discussing a possible supply relationship with your company.";
    case "general":
    default:
      return "Hello Sammydox, I visited your website and would like to make a business enquiry. Please share more information.";
  }
}

export function buildWhatsAppUrl(message: string): string {
  const digits = getCleanWhatsAppDigits();

  if (!digits) {
    return siteConfig.contact.whatsappFallbackUrl;
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryEmailUrl(
  intent: EnquiryIntent,
  productName?: string
): string {
  const message = buildWhatsAppMessage(intent, productName);
  const subjectMap: Record<EnquiryIntent, string> = {
    general: "Business Enquiry — Sammydox Resources Nigeria Limited",
    product: productName
      ? `Product Enquiry: ${productName}`
      : "Product Enquiry — Sammydox",
    wholesale: "Wholesale Supply Enquiry — Sammydox",
    distribution: "Distribution Opportunity Enquiry — Sammydox",
    supplier: "Supplier / Importation Partnership Enquiry — Sammydox",
  };
  return buildMailtoUrl(siteConfig.contact.email, subjectMap[intent], message);
}
