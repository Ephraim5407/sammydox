import { siteConfig } from "../config/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";

export function PrivacyPage() {
  const analyticsEnabled = Boolean(siteConfig.seo.ga4MeasurementId);

  useDocumentTitle({
    title: `Privacy Notice | ${siteConfig.name}`,
    description:
      "Privacy notice explaining how the Sammydox Resources Nigeria Limited website handles enquiries and external links.",
    path: "/privacy",
    jsonLd: buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Privacy Notice", path: "/privacy" },
    ]),
  });

  return (
    <>
      <section className="page-header">
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Privacy Notice" }]}
          />
          <span className="eyebrow">Website Information</span>
          <h1 className="page-header__title">Privacy Notice</h1>
          <p className="page-header__lead">
            How this website handles navigation, external messaging links, and
            visitor information.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="panel prose">
            <h2 style={{ marginTop: 0 }}>1. Static Website Architecture</h2>
            <p>
              This website for {siteConfig.name} operates as a static frontend
              information site. It does not offer user accounts, online payments,
              checkout carts, or server-side enquiry databases.
            </p>

            <h2>2. Messaging, Email, and External Links</h2>
            <p>
              When you click an enquiry button, email link, or verified
              social-media link, your browser opens an external service (such as
              your email client, WhatsApp, or the selected social platform). Any
              message you choose to send is governed by the privacy policy and
              terms of that external service.
            </p>
            <p>
              Clicking an enquiry button pre-fills a message draft; no message is
              sent automatically unless you send it yourself.
            </p>

            <h2>3. Analytics and Cookies</h2>
            {analyticsEnabled ? (
              <p>
                Aggregate website analytics are enabled via Google Analytics 4 to
                understand general page views and non-personal CTA interactions.
                No phone numbers or message contents are sent to analytics.
              </p>
            ) : (
              <p>
                This website does not currently run third-party advertising
                trackers or analytics cookies.
              </p>
            )}

            <h2>4. Contact</h2>
            <p>
              For questions regarding this website, contact{" "}
              <a href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
