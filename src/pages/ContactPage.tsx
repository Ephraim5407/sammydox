import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getConfiguredSocialLinks, siteConfig } from "../config/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
} from "../lib/seo";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";
import { WhatsAppButton } from "../components/conversion/WhatsAppButton";
import { SocialLinks } from "../components/ui/SocialLinks";

export function ContactPage() {
  useDocumentTitle({
    title: `Contact | ${siteConfig.name}`,
    description:
      "Contact Sammydox Resources Nigeria Limited by phone (+33 6 45 08 61 72), WhatsApp, or email for product enquiries, wholesale quotations, and supplier introductions.",
    path: "/contact",
    keywords:
      "Contact Sammydox, Sammydox phone number, Sammydox WhatsApp, +33 6 45 08 61 72, SAMMYDOX@HOTMAIL.COM, Lagos Nigeria",
    jsonLd: [
      buildOrganizationJsonLd(),
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
    ],
  });

  const socialLinks = getConfiguredSocialLinks();

  return (
    <>
      <section className="page-header">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
          <span className="eyebrow">Direct Contact</span>
          <h1 className="page-header__title">Contact Sammydox</h1>
          <p className="page-header__lead">
            Reach our trade desk directly by phone, WhatsApp, or email. Select
            the enquiry pathway below so your message arrives with clear
            commercial context.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <article className="panel">
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div className="panel__icon" aria-hidden="true">
                <MessageCircle size={18} />
              </div>
              <div>
                <h2 className="panel__title">Direct Trade Desk</h2>
                <p className="panel__text">
                  Choose an enquiry category to message us on WhatsApp:
                </p>
              </div>
            </div>

            <div style={{ display: "grid", gap: "0.75rem" }}>
              <div className="enquiry-channel">
                <div className="enquiry-channel__info">
                  <span className="enquiry-channel__title">
                    Product Availability &amp; Purchase
                  </span>
                  <span className="enquiry-channel__desc">
                    Single-unit specs, current stock, and purchase steps
                  </span>
                </div>
                <WhatsAppButton
                  intent="product"
                  label="WhatsApp"
                  size="sm"
                  variant="whatsapp"
                  ctaType="contact_product_whatsapp"
                />
              </div>

              <div className="enquiry-channel">
                <div className="enquiry-channel__info">
                  <span className="enquiry-channel__title">
                    Wholesale Supply &amp; Quotation
                  </span>
                  <span className="enquiry-channel__desc">
                    Bulk volume pricing and trade merchant restocking
                  </span>
                </div>
                <WhatsAppButton
                  intent="wholesale"
                  label="Request Quote"
                  size="sm"
                  variant="primary"
                  ctaType="contact_wholesale_whatsapp"
                />
              </div>

              <div className="enquiry-channel">
                <div className="enquiry-channel__info">
                  <span className="enquiry-channel__title">
                    Distribution &amp; Fleet Partnerships
                  </span>
                  <span className="enquiry-channel__desc">
                    Regional dealer arrangements and recurring supply
                  </span>
                </div>
                <WhatsAppButton
                  intent="distribution"
                  label="Discuss"
                  size="sm"
                  variant="secondary"
                  ctaType="contact_distribution_whatsapp"
                />
              </div>

              <div className="enquiry-channel">
                <div className="enquiry-channel__info">
                  <span className="enquiry-channel__title">
                    Manufacturer / Supplier Introduction
                  </span>
                  <span className="enquiry-channel__desc">
                    International export catalogues, MOQs, and supply terms
                  </span>
                </div>
                <WhatsAppButton
                  intent="supplier"
                  label="Introduce"
                  size="sm"
                  variant="secondary"
                  ctaType="contact_supplier_whatsapp"
                />
              </div>
            </div>
          </article>

          <div style={{ display: "grid", gap: "1.5rem", alignContent: "start" }}>
            <article className="panel">
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div className="panel__icon" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <h2 className="panel__title">Direct Phone &amp; WhatsApp</h2>
              </div>
              <p className="panel__text">
                Call directly or open a WhatsApp chat for immediate product,
                wholesale, and supplier enquiries:
              </p>
              <p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="mono"
                  style={{ fontWeight: 700, fontSize: "var(--text-lg)", color: "var(--color-navy-950)" }}
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="btn btn--primary btn--sm"
                >
                  <Phone size={15} aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <WhatsAppButton
                  intent="general"
                  label="Message on WhatsApp"
                  size="sm"
                  variant="whatsapp"
                  ctaType="contact_direct_whatsapp"
                />
              </div>
            </article>

            <article className="panel">
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div className="panel__icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <h2 className="panel__title">Official Email</h2>
              </div>
              <p className="panel__text">
                For formal trade proposals, product catalogues, or written
                correspondence:
              </p>
              <p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mono"
                  style={{ fontWeight: 600, fontSize: "var(--text-sm)" }}
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </article>

            <article className="panel">
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div className="panel__icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <h2 className="panel__title">Registered Corporate Address</h2>
              </div>
              <p className="panel__text" style={{ color: "var(--color-ink-2)", fontWeight: 500 }}>
                {siteConfig.legal.registeredAddress}
              </p>
              <p
                style={{
                  fontSize: "var(--text-xs)",
                  color: "var(--color-ink-muted)",
                  lineHeight: 1.6,
                }}
              >
                Registered address per CAC status report (
                <span className="mono">RC {siteConfig.legal.rcNumber}</span>).
                Please contact our trade desk prior to scheduling an in-person
                visit.
              </p>
            </article>

            {socialLinks.length > 0 && (
              <article className="panel">
                <h2 className="panel__title">Official Social Channels</h2>
                <SocialLinks tone="light" />
              </article>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
