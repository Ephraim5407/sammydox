import { useMemo } from "react";
import {
  buildEnquiryEmailUrl,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  isWhatsAppConfigured,
  type EnquiryIntent,
} from "../lib/whatsapp";

export interface UseWhatsAppLinkResult {
  href: string;
  emailHref: string;
  message: string;
  isConfigured: boolean;
}

export function useWhatsAppLink(
  intent: EnquiryIntent,
  productName?: string
): UseWhatsAppLinkResult {
  return useMemo(() => {
    const message = buildWhatsAppMessage(intent, productName);
    const configured = isWhatsAppConfigured();
    return {
      href: buildWhatsAppUrl(message),
      emailHref: buildEnquiryEmailUrl(intent, productName),
      message,
      isConfigured: configured,
    };
  }, [intent, productName]);
}
