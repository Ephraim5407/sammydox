import { siteConfig } from "../config/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { Button } from "../components/ui/Button";
import { WhatsAppButton } from "../components/conversion/WhatsAppButton";

export function NotFoundPage() {
  useDocumentTitle({
    title: `Page Not Found | ${siteConfig.shortName}`,
    description: `The requested page could not be found on ${siteConfig.name}.`,
    path: "/404",
    robots: "noindex, nofollow",
  });

  return (
    <section className="section">
      <div className="container">
        <div className="panel" style={{ maxWidth: "620px", marginInline: "auto" }}>
          <span className="eyebrow">404 — Page Not Found</span>
          <h1 style={{ fontSize: "var(--text-3xl)" }}>We could not find that page</h1>
          <p className="panel__text">
            The link may have moved or the web address may be incorrect. You can
            return to the homepage, browse the product catalogue, or contact
            Sammydox directly.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <Button as="link" to="/" variant="primary">
              Back to Home
            </Button>
            <Button as="link" to="/products" variant="secondary">
              Explore Products
            </Button>
            <WhatsAppButton
              intent="general"
              label="Contact Trade Desk"
              variant="secondary"
              ctaType="not_found_whatsapp"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
