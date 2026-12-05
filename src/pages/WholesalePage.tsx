import { CheckCircle2, Layers, Store, Truck } from "lucide-react";
import { siteConfig } from "../config/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
} from "../lib/seo";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Button } from "../components/ui/Button";
import { WhatsAppButton } from "../components/conversion/WhatsAppButton";
import { EnquiryCTA } from "../components/conversion/EnquiryCTA";

export function WholesalePage() {
  useDocumentTitle({
    title: `Wholesale & Distribution | ${siteConfig.name}`,
    description:
      "Discuss wholesale product supply, retail restocking, fleet vehicles, and distribution opportunities in Nigeria with Sammydox Resources Nigeria Limited.",
    path: "/wholesale-distribution",
    keywords:
      "wholesale distribution Nigeria, bulk merchandise Lagos, fleet vehicle supply Nigeria, Sammydox wholesale",
    jsonLd: [
      buildOrganizationJsonLd(),
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Wholesale & Distribution", path: "/wholesale-distribution" },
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
              { label: "Wholesale & Distribution" },
            ]}
          />
          <span className="eyebrow">Trade &amp; Commercial Buyers</span>
          <h1 className="page-header__title">Wholesale &amp; Distribution</h1>
          <p className="page-header__lead">
            A widely trusted and recommended Nigerian import, export, and
            wholesale company serving distributors, retailers, and fleet buyers
            seeking dependable merchandise sourcing and direct commercial supply.
          </p>
          <div className="page-header__actions">
            <WhatsAppButton
              intent="wholesale"
              label="Discuss Wholesale Supply"
              variant="primary"
              ctaType="wholesale_hero_whatsapp"
            />
            <WhatsAppButton
              intent="distribution"
              label="Discuss Distribution"
              variant="secondary"
              ctaType="distribution_hero_whatsapp"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Buyer Channels"
            title="Commercial supply pathways"
            subtitle="Select the trade structure that aligns with your purchasing volume and distribution model."
          />

          <div className="grid-3">
            <article className="pathway-card">
              <div className="pathway-card__head">
                <span className="pathway-card__index">01 · RETAIL TRADE</span>
                <div className="panel__icon" aria-hidden="true">
                  <Store size={18} />
                </div>
              </div>
              <h3 className="panel__title">Retailers</h3>
              <p className="panel__text">
                Businesses purchasing merchandise for direct sale to end
                customers and seeking clear stock availability and repeat
                ordering communication.
              </p>
            </article>

            <article className="pathway-card">
              <div className="pathway-card__head">
                <span className="pathway-card__index">02 · BULK MERCHANTS</span>
                <div className="panel__icon" aria-hidden="true">
                  <Layers size={18} />
                </div>
              </div>
              <h3 className="panel__title">Wholesalers</h3>
              <p className="panel__text">
                Bulk buyers and trade merchants looking to discuss available
                inventory, volume pricing enquiries, and supply scheduling
                directly.
              </p>
            </article>

            <article className="pathway-card">
              <div className="pathway-card__head">
                <span className="pathway-card__index">03 · REGIONAL &amp; FLEET</span>
                <div className="panel__icon" aria-hidden="true">
                  <Truck size={18} />
                </div>
              </div>
              <h3 className="panel__title">Distributors &amp; Fleet Buyers</h3>
              <p className="panel__text">
                Commercial operators and dealers interested in recurring supply
                arrangements or multi-unit vehicle and equipment enquiries.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container grid-2">
          <div className="prose">
            <h2>How to Make a Wholesale Enquiry</h2>
            <p>
              Because stock availability, product configurations, and bulk order
              terms vary by shipment and product line, Sammydox handles wholesale
              quotations directly rather than displaying static bulk pricing
              online.
            </p>
            <p>
              When contacting our trade desk, indicate the product category,
              estimated quantity, and whether you are enquiring for retail
              restocking, wholesale purchase, or regional distribution.
            </p>
            <div style={{ paddingTop: "0.5rem" }}>
              <Button as="link" to="/products" variant="secondary">
                Review Product Catalogue
              </Button>
            </div>
          </div>

          <div className="panel">
            <h3 className="panel__title">Enquiry Checklist</h3>
            <ul className="clean-list">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Product name or category of interest.</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Your business role (retailer, wholesaler, dealer, or distributor).</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Approximate quantity or order frequency you wish to discuss.</span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Preferred delivery or pickup location in Nigeria to confirm logistics.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <EnquiryCTA
        eyebrow="Wholesale & Distribution"
        title="Ready to request a wholesale quotation?"
        description="Connect directly with Sammydox to discuss available stock and trade requirements."
        intent="wholesale"
        primaryLabel="Discuss a Wholesale Requirement"
        ctaType="wholesale_bottom_whatsapp"
        secondaryTo="/contact"
        secondaryLabel="Other Contact Options"
      />
    </>
  );
}
