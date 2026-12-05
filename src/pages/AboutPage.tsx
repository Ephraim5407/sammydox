import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "../config/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
} from "../lib/seo";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";
import { SectionHeading } from "../components/ui/SectionHeading";
import { EnquiryCTA } from "../components/conversion/EnquiryCTA";

export function AboutPage() {
  useDocumentTitle({
    title: `About | ${siteConfig.name}`,
    description:
      "Learn about Sammydox Resources Nigeria Limited (RC 9997683), a registered Nigerian general-merchandise and importation company serving business and individual buyers.",
    path: "/about",
    keywords:
      "About Sammydox Resources Nigeria Limited, RC 9997683, CAC registered importer Nigeria, Lagos merchandise company",
    jsonLd: [
      buildOrganizationJsonLd(),
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  });

  return (
    <>
      <section className="page-header">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "About" }]} />
          <span className="eyebrow">Corporate Overview</span>
          <h1 className="page-header__title">{siteConfig.name}</h1>
          <p className="page-header__lead">
            A widely trusted and recommended Nigerian import, export, and
            general-merchandise company focused on sourcing commercial products,
            bringing them into the Nigerian market, and serving business and
            individual buyers directly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div className="prose">
            <h2>What Sammydox Does</h2>
            <p>
              {siteConfig.name} operates across general merchandise trade and
              product importation into Nigeria. Our mandate is connecting
              dependable product sourcing with clear commercial channels across
              wholesale, distribution, and retail supply.
            </p>
            <p>
              Whether a buyer is requesting a single unit, a retailer is
              planning repeat stock, a wholesaler is evaluating bulk
              availability, or an international manufacturer is exploring supply
              into Nigeria, we prioritise straightforward communication and
              durable trade relationships.
            </p>
          </div>

          <div className="pathway-card">
            <div className="pathway-card__head">
              <span className="pathway-card__index">OPERATING PRINCIPLES</span>
            </div>
            <h2 className="panel__title">Commercial Approach</h2>
            <ul className="clean-list">
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  Direct product discovery and enquiry-led confirmation of
                  availability, specifications, and purchasing steps.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  Dedicated trade channels for individual buyers, retailers,
                  wholesalers, fleet buyers, and distributors.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  Openness to local and international supplier relationships for
                  lawful general merchandise imported into Nigeria.
                </span>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>
                  Transparent corporate registration particulars as supplied from
                  the Corporate Affairs Commission (CAC) status report.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--surface">
        <div className="container">
          <SectionHeading
            eyebrow="Corporate Profile"
            title="Registered Company Information"
            subtitle="Corporate details below reflect the Corporate Affairs Commission (CAC) status report supplied by the company owner."
          />

          <table className="facts-table">
            <tbody>
              <tr>
                <th scope="row">Company Name</th>
                <td>{siteConfig.name}</td>
              </tr>
              <tr>
                <th scope="row">RC Number</th>
                <td className="mono">{siteConfig.legal.rcNumber}</td>
              </tr>
              <tr>
                <th scope="row">Company Type</th>
                <td>{siteConfig.legal.companyType}</td>
              </tr>
              <tr>
                <th scope="row">Registration Date</th>
                <td className="mono">{siteConfig.legal.registrationDateDisplay}</td>
              </tr>
              <tr>
                <th scope="row">Status (Per Supplied Report)</th>
                <td>{siteConfig.legal.status}</td>
              </tr>
              <tr>
                <th scope="row">Ordinary Share Capital</th>
                <td className="mono">{siteConfig.legal.shareCapital}</td>
              </tr>
              <tr>
                <th scope="row">Registered Address</th>
                <td>{siteConfig.legal.registeredAddress}</td>
              </tr>
              <tr>
                <th scope="row">Principal Business Activity</th>
                <td>{siteConfig.legal.principalActivitySummary}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <EnquiryCTA
        eyebrow="Get in Touch"
        title="Have a question about our company or products?"
        description="Contact Sammydox directly to discuss product availability, wholesale supply, or supplier introductions."
        intent="general"
        primaryLabel="Contact Trade Desk"
        ctaType="about_whatsapp"
        secondaryTo="/products"
        secondaryLabel="Explore Products"
      />
    </>
  );
}
