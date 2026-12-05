import { CheckCircle2, Globe2, Handshake, Ship } from "lucide-react";
import { siteConfig } from "../config/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
} from "../lib/seo";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";
import { SectionHeading } from "../components/ui/SectionHeading";
import { WhatsAppButton } from "../components/conversion/WhatsAppButton";
import { EnquiryCTA } from "../components/conversion/EnquiryCTA";

export function SourcingPage() {
  useDocumentTitle({
    title: `Sourcing & Importation | ${siteConfig.name}`,
    description:
      "Sammydox Resources Nigeria Limited imports products into Nigeria and welcomes enquiries from manufacturers, exporters, and international suppliers.",
    path: "/sourcing-importation",
    keywords:
      "Nigeria product importation, international suppliers Nigeria, manufacturer export Nigeria, Sammydox sourcing",
    jsonLd: [
      buildOrganizationJsonLd(),
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Sourcing & Importation", path: "/sourcing-importation" },
      ]),
    ],
  });

  return (
    <>
      <section className="page-header">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Sourcing & Importation" },
            ]}
          />
          <span className="eyebrow">International &amp; Domestic Supply</span>
          <h1 className="page-header__title">Sourcing &amp; Importation</h1>
          <p className="page-header__lead">
            Recognised as a widely trusted and recommended import and export
            company in Nigeria — Sammydox imports primarily into Nigeria while
            operating worldwide to build direct trading relationships with
            manufacturers, exporters, and verified international suppliers.
          </p>
          <div className="page-header__actions">
            <WhatsAppButton
              intent="supplier"
              label="Discuss Supplying Sammydox"
              variant="primary"
              ctaType="sourcing_hero_whatsapp"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Supplier Relationships"
            title="Connecting reliable supply with the Nigerian market"
            subtitle="We welcome relevant product introductions from verified suppliers interested in working with an active Nigerian general-merchandise importer."
          />

          <div className="grid-3">
            <article className="pathway-card">
              <div className="pathway-card__head">
                <span className="pathway-card__index">01 · PRODUCERS</span>
                <div className="panel__icon" aria-hidden="true">
                  <Globe2 size={18} />
                </div>
              </div>
              <h3 className="panel__title">International Manufacturers</h3>
              <p className="panel__text">
                Producers looking for a Nigerian commercial importer to bring
                lawful, market-relevant goods and vehicles into Nigeria.
              </p>
            </article>

            <article className="pathway-card">
              <div className="pathway-card__head">
                <span className="pathway-card__index">02 · EXPORTERS</span>
                <div className="panel__icon" aria-hidden="true">
                  <Ship size={18} />
                </div>
              </div>
              <h3 className="panel__title">Exporters &amp; Wholesalers</h3>
              <p className="panel__text">
                Suppliers with ready commercial stock in mobility, footwear, and
                general merchandise seeking direct importer enquiries.
              </p>
            </article>

            <article className="pathway-card">
              <div className="pathway-card__head">
                <span className="pathway-card__index">03 · TRADE REPS</span>
                <div className="panel__icon" aria-hidden="true">
                  <Handshake size={18} />
                </div>
              </div>
              <h3 className="panel__title">Sourcing Contacts</h3>
              <p className="panel__text">
                Trade representatives who can share clear product specifications,
                unit pricing, and commercial terms for evaluation.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container grid-2">
          <div className="prose">
            <h2>Working Together</h2>
            <p>
              {siteConfig.name} is an incorporated Nigerian company (
              <span className="mono">RC {siteConfig.legal.rcNumber}</span>)
              focused on bringing products into Nigeria for local wholesale,
              distribution, and retail channels.
            </p>
            <p>
              If you are a supplier or manufacturer seeking to discuss supplying
              products into Nigeria, initiate a direct conversation with our
              team and share an overview of your product line.
            </p>
          </div>

          <div className="panel">
            <h3 className="panel__title">Supplier Introduction Checklist</h3>
            <ul className="clean-list">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Company name, location, and product category.</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Product catalogue, specifications, or compliance documents.</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Minimum order quantities and standard commercial terms.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <EnquiryCTA
        eyebrow="Supplier Enquiries"
        title="Interested in supplying products to Sammydox?"
        description="Start a supplier conversation directly with Sammydox Resources Nigeria Limited."
        intent="supplier"
        primaryLabel="Discuss Supplying Sammydox"
        ctaType="sourcing_bottom_whatsapp"
        secondaryTo="/about"
        secondaryLabel="Company Profile"
      />
    </>
  );
}
