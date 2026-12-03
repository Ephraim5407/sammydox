import { Info, Mail, MessageCircle } from "lucide-react";
import { useWhatsAppLink } from "../../hooks/useWhatsAppLink";
import { trackEvent } from "../../lib/analytics";
import type { EnquiryIntent } from "../../lib/whatsapp";

interface WhatsAppButtonProps {
  intent: EnquiryIntent;
  label: string;
  productName?: string;
  productSlug?: string;
  size?: "lg" | "md" | "sm";
  variant?: "whatsapp" | "primary" | "gold" | "secondary" | "outline-light";
  ctaType?: string;
  className?: string;
}

export function WhatsAppButton({
  intent,
  label,
  productName,
  productSlug,
  size = "md",
  variant = "whatsapp",
  ctaType = "whatsapp_cta",
  className = "",
}: WhatsAppButtonProps) {
  const { href, emailHref, isConfigured } = useWhatsAppLink(intent, productName);

  const classes = [
    "btn",
    `btn--${variant}`,
    size === "sm" ? "btn--sm" : size === "lg" ? "btn--lg" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const handleClick = () => {
    trackEvent("whatsapp_click", {
      ctaType,
      intent,
      productSlug,
    });
    if (intent === "wholesale" || intent === "distribution") {
      trackEvent("wholesale_enquiry_click", { ctaType, intent });
    } else if (intent === "supplier") {
      trackEvent("supplier_enquiry_click", { ctaType, intent });
    }
  };

  if (!isConfigured) {
    return (
      <a
        href={emailHref}
        className={classes}
        onClick={handleClick}
        aria-label={`${label} via email`}
      >
        <Mail size={16} aria-hidden="true" />
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
      onClick={handleClick}
      aria-label={`${label} on WhatsApp (opens in a new tab)`}
    >
      <MessageCircle size={16} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export function WhatsAppConfigNotice() {
  const { isConfigured } = useWhatsAppLink("general");

  if (isConfigured) {
    return null;
  }

  return (
    <div className="wa-unconfigured-notice" role="note">
      <Info size={16} style={{ flexShrink: 0, marginTop: "2px", color: "var(--color-navy-800)" }} aria-hidden="true" />
      <span>
        <strong>Direct email enquiry active:</strong> Enquiry buttons currently open a prefilled email to Sammydox while our dedicated WhatsApp business line is being finalised.
      </span>
    </div>
  );
}
