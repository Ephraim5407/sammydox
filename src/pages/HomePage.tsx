import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FileCheck2,
  Globe2,
  Layers,
  PackageCheck,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { siteConfig } from "../config/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import {
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildVideoObjectsJsonLd,
  buildWebSiteJsonLd,
} from "../lib/seo";
import { Button } from "../components/ui/Button";
import { SectionHeading } from "../components/ui/SectionHeading";
import { ProductGrid } from "../components/products/ProductGrid";
import { WhatsAppButton } from "../components/conversion/WhatsAppButton";
import { EnquiryCTA } from "../components/conversion/EnquiryCTA";
import { TradeFlowAnimation } from "../components/ui/TradeFlowAnimation";
import { MediaShowcase } from "../components/ui/MediaShowcase";

const HOME_FAQS = [
  {
    question: "Is Sammydox Resources Nigeria Limited a registered Nigerian company?",
    answer:
      "Yes. Sammydox Resources Nigeria Limited is a Private Company Limited by Shares registered with the Corporate Affairs Commission (CAC) under RC Number 9997683, with its registered corporate office in Oko-Afo, Lagos State, Nigeria.",
  },
  {
    question: "How can I enquire about product pricing, specs, or availability?",
    answer:
      "You can call or message our trade desk directly on +33 6 45 08 61 72 via phone or WhatsApp, or email SAMMYDOX@HOTMAIL.COM. Every product page also includes a prefilled enquiry button.",
  },
  {
    question: "Does Sammydox supply both individual buyers and wholesale distributors?",
    answer:
      "Yes. We work with individual buyers purchasing single units as well as retailers, wholesalers, fleet operators, and regional distributors across Nigeria.",
  },
  {
    question: "Can international manufacturers and exporters supply products to Sammydox?",
    answer:
      "Yes. Sammydox actively imports lawful commercial merchandise into Nigeria and welcomes direct introductions from manufacturers, exporters, and trade representatives.",
  },
];

export function HomePage() {
  useDocumentTitle({
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    path: "/",
    ogImage: "/images/foton-view-c2-front.jpg",
    ogImageAlt: "Foton View C2 commercial van and Sammydox Nigeria merchandise",
    keywords:
      "Sammydox Resources Nigeria Limited, RC 9997683, general merchandise Nigeria, product importation Lagos, SAT passenger tricycle, hydraulic cargo tricycle, Foton View C2 van, wholesale Nigeria",
    jsonLd: [
      buildOrganizationJsonLd(),
      buildWebSiteJsonLd(),
      buildFaqJsonLd(HOME_FAQS),
      ...buildVideoObjectsJsonLd(),
    ],
  });

  const featuredProducts = PRODUCTS.filter((product) => product.featured);

  return (
    <>
      <section className="hero-executive" aria-labelledby="hero-heading">
        <div className="container">
          <div className="hero-executive__inner">
            <div className="hero-executive__content">
              <span className="eyebrow" style={{ color: "var(--color-gold-400)" }}>
                Trusted Nigerian Import &amp; Export Partner · RC {siteConfig.legal.rcNumber}
              </span>
              <h1 id="hero-heading" className="hero-executive__title">
                Products sourced for businesses.{" "}
                <span className="hero-executive__title-accent">
                  Access made easier
                </span>{" "}
                for buyers.
              </h1>
              <p className="hero-executive__lead">
                Recognised as a widely trusted and recommended import, export,
                and general-merchandise company in Nigeria — {siteConfig.name}{" "}
                imports primarily into Nigeria while operating worldwide to
                connect global manufacturers with individual buyers, retailers,
                wholesalers, and commercial fleet distributors.
              </p>

              <div className="hero-executive__actions">
                <Button as="link" to="/products" variant="gold" size="lg">
                  <span>Explore Catalogue</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
                <WhatsAppButton
                  intent="general"
                  label="WhatsApp Trade Desk"
                  ctaType="hero_whatsapp"
                  variant="whatsapp"
                  size="lg"
                />
                <a
                  href={siteConfig.contact.phoneHref}
                  className="btn btn--outline-light btn--lg"
                  aria-label={`Call Sammydox on ${siteConfig.contact.phoneDisplay}`}
                >
                  <Phone size={16} aria-hidden="true" />
                  <span className="mono">{siteConfig.contact.phoneDisplay}</span>
                </a>
              </div>

              <div
                className="hero-executive__meta"
                aria-label="Confirmed corporate details"
              >
                <div className="hero-executive__meta-item">
                  <span className="hero-executive__meta-label">Corporate Status</span>
                  <span className="hero-executive__meta-value">
                    CAC Active · <span className="mono">RC {siteConfig.legal.rcNumber}</span>
                  </span>
                </div>
                <div className="hero-executive__meta-item">
                  <span className="hero-executive__meta-label">Direct Phone &amp; WhatsApp</span>
                  <span className="hero-executive__meta-value mono">
                    {siteConfig.contact.phoneDisplay}
                  </span>
                </div>
                <div className="hero-executive__meta-item">
                  <span className="hero-executive__meta-label">Trade Channels</span>
                  <span className="hero-executive__meta-value">
                    Retail, Wholesale &amp; Import
                  </span>
                </div>
              </div>
            </div>

            <div className="hero-showcase" aria-label="Featured merchandise showcase">
              <Link
                to="/products/foton-view-c2-van"
                className="hero-showcase__card hero-showcase__card--primary"
              >
                <div className="hero-showcase__media">
                  <img
                    src="/images/foton-view-c2-front.jpg"
                    alt="White Foton View C2 commercial van"
                    width={1280}
                    height={854}
                    fetchPriority="high"
                  />
                </div>
                <div className="hero-showcase__caption">
                  <div>
                    <div className="hero-showcase__title">Foton View C2 Van</div>
                    <div className="hero-showcase__sub">
                      Commercial &amp; Passenger Fleet
                    </div>
                  </div>
                  <span className="hero-showcase__code">01 / VEHICLES</span>
                </div>
              </Link>

              <Link
                to="/products/sat-passenger-tricycle"
                className="hero-showcase__card"
              >
                <div className="hero-showcase__media">
                  <img
                    src="/images/sat-passenger-tricycle-yellow-factory.jpg"
                    alt="Yellow SAT passenger tricycle under factory inspection with enclosed windshield and canopy"
                    width={1280}
                    height={960}
                    loading="eager"
                  />
                </div>
                <div className="hero-showcase__caption">
                  <div>
                    <div className="hero-showcase__title">SAT Passenger Tricycle</div>
                  </div>
                  <span className="hero-showcase__code">02</span>
                </div>
              </Link>

              <Link
                to="/products/hydraulic-tipping-cargo-tricycle"
                className="hero-showcase__card"
              >
                <div className="hero-showcase__media">
                  <img
                    src="/images/cargo-dump-tricycle-side.jpg"
                    alt="Blue three-wheeled cargo tricycle with steel dump bed"
                    width={1080}
                    height={790}
                    loading="eager"
                  />
                </div>
                <div className="hero-showcase__caption">
                  <div>
                    <div className="hero-showcase__title">Hydraulic Cargo Tricycle</div>
                  </div>
                  <span className="hero-showcase__code">03</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Corporate verification summary">
        <div className="container">
          <div className="trust-strip__grid">
            <div className="trust-strip__item">
              <ShieldCheck size={18} className="trust-strip__icon" aria-hidden="true" />
              <div>
                <div className="trust-strip__label">CAC Registration</div>
                <div className="trust-strip__value mono">RC {siteConfig.legal.rcNumber}</div>
              </div>
            </div>
            <div className="trust-strip__item">
              <Building2 size={18} className="trust-strip__icon" aria-hidden="true" />
              <div>
                <div className="trust-strip__label">Company Structure</div>
                <div className="trust-strip__value">Limited by Shares</div>
              </div>
            </div>
            <div className="trust-strip__item">
              <Globe2 size={18} className="trust-strip__icon" aria-hidden="true" />
              <div>
                <div className="trust-strip__label">Core Mandate</div>
                <div className="trust-strip__value">Import, Export &amp; Distribution</div>
              </div>
            </div>
            <div className="trust-strip__item">
              <FileCheck2 size={18} className="trust-strip__icon" aria-hidden="true" />
              <div>
                <div className="trust-strip__label">Primary Market &amp; Reach</div>
                <div className="trust-strip__value">Nigeria · Worldwide Trade</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="featured-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Product Catalogue"
            title="Featured Products & Merchandise"
            subtitle="Explore key vehicles and merchandise from our active catalogue. Contact Sammydox directly for current unit availability, specifications, and commercial terms."
            action={
              <Button as="link" to="/products" variant="secondary">
                View All Products ({PRODUCTS.length})
              </Button>
            }
          />
          <ProductGrid products={featuredProducts} columns={2} />
        </div>
      </section>

      <section className="section" aria-label="Global import and export logistics">
        <div className="container">
          <TradeFlowAnimation />
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="inspection-media-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Live Verification"
            title="Factory & Warehouse Unit Inspection"
            subtitle="Watch real walkaround and warehouse inspection videos of our imported yellow SAT passenger tricycles, commercial fleet units, and ready stock."
          />
          <MediaShowcase />
        </div>
      </section>

      <section className="section" aria-labelledby="pathways-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Commercial Channels"
            title="A recommended import and export partner for every buyer"
            subtitle="Widely trusted across Nigeria whether you are purchasing a single unit, sourcing wholesale inventory for resale, or building international import and export supply channels."
          />

          <div className="grid-3">
            <article className="pathway-card">
              <div className="pathway-card__head">
                <span className="pathway-card__index">01 · RETAIL &amp; DIRECT</span>
                <div className="panel__icon" aria-hidden="true">
                  <PackageCheck size={18} />
                </div>
              </div>
              <h3 className="panel__title">Individual Buyers &amp; Retailers</h3>
              <p className="panel__text">
                Direct product discovery for single-unit purchases or shop
                restocking with clear confirmation before ordering.
              </p>
              <ul className="clean-list">
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Direct confirmation of unit availability and specs</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Clear pickup or delivery coordination in Nigeria</span>
                </li>
              </ul>
              <div className="pathway-card__actions">
                <WhatsAppButton
                  intent="product"
                  label="Product Enquiry"
                  ctaType="home_individual_whatsapp"
                  variant="primary"
                  size="sm"
                />
                <Button as="link" to="/products" variant="secondary" size="sm">
                  Catalogue
                </Button>
              </div>
            </article>

            <article className="pathway-card">
              <div className="pathway-card__head">
                <span className="pathway-card__index">02 · WHOLESALE &amp; FLEET</span>
                <div className="panel__icon" aria-hidden="true">
                  <Truck size={18} />
                </div>
              </div>
              <h3 className="panel__title">Wholesalers &amp; Distributors</h3>
              <p className="panel__text">
                Commercial volume supply, recurring inventory sourcing, and
                multi-unit fleet discussions for Nigerian trade buyers.
              </p>
              <ul className="clean-list">
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Tailored bulk quotations by shipment &amp; volume</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Regional distribution &amp; dealer partnerships</span>
                </li>
              </ul>
              <div className="pathway-card__actions">
                <WhatsAppButton
                  intent="wholesale"
                  label="Wholesale Quote"
                  ctaType="home_wholesale_whatsapp"
                  variant="primary"
                  size="sm"
                />
                <Button
                  as="link"
                  to="/wholesale-distribution"
                  variant="secondary"
                  size="sm"
                >
                  Trade Info
                </Button>
              </div>
            </article>

            <article className="pathway-card">
              <div className="pathway-card__head">
                <span className="pathway-card__index">03 · GLOBAL SOURCING</span>
                <div className="panel__icon" aria-hidden="true">
                  <Layers size={18} />
                </div>
              </div>
              <h3 className="panel__title">Manufacturers &amp; Suppliers</h3>
              <p className="panel__text">
                Direct import partnerships for manufacturers, exporters, and
                trade suppliers bringing lawful goods into the Nigerian market.
              </p>
              <ul className="clean-list">
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Direct importer review of catalogues &amp; MOQs</span>
                </li>
                <li>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>Long-term Nigerian market distribution reach</span>
                </li>
              </ul>
              <div className="pathway-card__actions">
                <WhatsAppButton
                  intent="supplier"
                  label="Supplier Intro"
                  ctaType="home_supplier_whatsapp"
                  variant="primary"
                  size="sm"
                />
                <Button
                  as="link"
                  to="/sourcing-importation"
                  variant="secondary"
                  size="sm"
                >
                  Import Scope
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="trust-heading">
        <div className="container">
          <div className="registry-split">
            <div className="prose">
              <span className="eyebrow">Corporate Verification</span>
              <h2 id="trust-heading" className="section-heading__title">
                Registered Nigerian Business Standing
              </h2>
              <p>
                {siteConfig.name} operates transparently as a widely trusted,
                recommended Nigerian import, export, and general-merchandise
                company limited by shares. The corporate particulars opposite
                reflect the Corporate Affairs Commission (CAC) status report
                supplied by the company owner.
              </p>
              <p>
                {siteConfig.legal.principalActivitySummary}
              </p>
              <div style={{ paddingTop: "0.5rem" }}>
                <Button as="link" to="/about" variant="secondary">
                  Full Corporate Profile
                </Button>
              </div>
            </div>

            <table className="facts-table" aria-label="Registered corporate facts">
              <tbody>
                <tr>
                  <th scope="row">Legal Name</th>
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
                  <th scope="row">Phone &amp; WhatsApp</th>
                  <td>
                    <a href={siteConfig.contact.phoneHref} className="mono">
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </td>
                </tr>
                <tr>
                  <th scope="row">Registered Address</th>
                  <td>{siteConfig.legal.registeredAddress}</td>
                </tr>
                <tr>
                  <th scope="row">Official Email</th>
                  <td>
                    <a href={`mailto:${siteConfig.contact.email}`}>
                      {siteConfig.contact.email}
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            subtitle="Key information on corporate registration, direct purchasing, wholesale supply, and reaching Sammydox."
          />
          <div className="faq-grid">
            {HOME_FAQS.map((item) => (
              <article key={item.question} className="faq-item">
                <h3 className="faq-item__q">{item.question}</h3>
                <p className="faq-item__a">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EnquiryCTA
        eyebrow="Direct Trade Desk"
        title="Ready to discuss a unit purchase, wholesale order, or supply partnership?"
        description={`Call or message ${siteConfig.contact.phoneDisplay} directly, or send your product category and volume details to our trade desk.`}
        intent="general"
        primaryLabel="WhatsApp Trade Desk"
        ctaType="home_bottom_whatsapp"
        secondaryTo="/contact"
        secondaryLabel="All Contact Options"
      />
    </>
  );
}
