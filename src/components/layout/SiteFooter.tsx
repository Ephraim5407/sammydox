import { Link } from "react-router-dom";
import { FOOTER_COMPANY_LINKS, FOOTER_CATALOGUE_LINKS } from "../../data/navigation";
import { siteConfig } from "../../config/site";
import { SocialLinks } from "../ui/SocialLinks";
import { WhatsAppButton } from "../conversion/WhatsAppButton";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__upper">
        <div className="container">
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <span className="site-footer__logo-badge">
                  <img
                    src={siteConfig.assets.logo}
                    alt={siteConfig.assets.logoAlt}
                    width={40}
                    height={34}
                    className="brand-link__mark"
                    loading="lazy"
                  />
                </span>
                <div>
                  <span className="site-footer__brand-name">{siteConfig.shortName}</span>
                  <span className="site-footer__brand-sub">Resources Nigeria Limited</span>
                </div>
              </div>
              <p className="site-footer__brand-desc">
                Nigerian general-merchandise and product importation enterprise
                serving individual buyers, retailers, wholesalers, fleet
                operators, and international suppliers.
              </p>
              <span className="rc-badge">
                CAC REG. RC {siteConfig.legal.rcNumber} · {siteConfig.legal.status.toUpperCase()}
              </span>
              <div>
                <WhatsAppButton
                  intent="general"
                  label="Message Sammydox"
                  size="sm"
                  variant="gold"
                  ctaType="footer_whatsapp"
                />
              </div>
            </div>

            <div>
              <h2 className="site-footer__heading">Company</h2>
              <ul className="site-footer__list">
                {FOOTER_COMPANY_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="site-footer__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="site-footer__heading">Catalogue</h2>
              <ul className="site-footer__list">
                {FOOTER_CATALOGUE_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="site-footer__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="site-footer__heading">Corporate Office</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                <p className="site-footer__meta">
                  <strong>Entity:</strong> {siteConfig.legal.companyType}
                </p>
                <p className="site-footer__meta">
                  <strong>Registered Address:</strong>{" "}
                  {siteConfig.legal.registeredAddress}
                </p>
                <p className="site-footer__meta">
                  <strong>Phone &amp; WhatsApp:</strong>{" "}
                  <a href={siteConfig.contact.phoneHref} className="site-footer__link mono">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </p>
                <p className="site-footer__meta">
                  <strong>Official Email:</strong>{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="site-footer__link"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
                <SocialLinks tone="dark" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="site-footer__divider" />

      <div className="container">
        <div className="site-footer__bottom">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Corporate registration details reflect supplied CAC status report (<span className="mono">RC {siteConfig.legal.rcNumber}</span>).
          </p>
        </div>
      </div>
    </footer>
  );
}
