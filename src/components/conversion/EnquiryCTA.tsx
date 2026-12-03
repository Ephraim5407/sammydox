import { WhatsAppButton } from "./WhatsAppButton";
import { Button } from "../ui/Button";
import type { EnquiryIntent } from "../../lib/whatsapp";

interface EnquiryCTAProps {
  eyebrow: string;
  title: string;
  description: string;
  intent: EnquiryIntent;
  primaryLabel: string;
  ctaType: string;
  secondaryTo?: string;
  secondaryLabel?: string;
  tone?: "navy" | "surface";
}

export function EnquiryCTA({
  eyebrow,
  title,
  description,
  intent,
  primaryLabel,
  ctaType,
  secondaryTo,
  secondaryLabel,
  tone = "navy",
}: EnquiryCTAProps) {
  const isNavy = tone === "navy";

  return (
    <section
      className={isNavy ? "section section--navy" : "section section--surface"}
      aria-label={title}
    >
      <div className="container">
        <div className="enquiry-band">
          <div className="prose">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="section-heading__title" style={{ marginTop: "0.4rem" }}>
              {title}
            </h2>
            <p
              style={{
                color: isNavy
                  ? "var(--color-ink-on-dark-2)"
                  : "var(--color-ink-muted)",
              }}
            >
              {description}
            </p>
          </div>
          <div className="enquiry-band__actions">
            <WhatsAppButton
              intent={intent}
              label={primaryLabel}
              ctaType={ctaType}
              variant={isNavy ? "gold" : "primary"}
              size="lg"
            />
            {secondaryTo && secondaryLabel && (
              <Button
                as="link"
                to={secondaryTo}
                variant={isNavy ? "outline-light" : "secondary"}
                size="lg"
              >
                {secondaryLabel}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
