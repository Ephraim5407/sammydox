import { useCallback, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Mail, MapPin, Menu, Phone, ShieldCheck } from "lucide-react";
import { MAIN_NAVIGATION } from "../../data/navigation";
import { siteConfig } from "../../config/site";
import { WhatsAppButton } from "../conversion/WhatsAppButton";
import { MobileNavigation } from "./MobileNavigation";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <div className="utility-bar__group">
            <span className="utility-bar__item">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>{siteConfig.name}</span>
            </span>
            <span className="utility-bar__rc">
              CAC RC {siteConfig.legal.rcNumber}
            </span>
          </div>
          <div className="utility-bar__group">
            <span className="utility-bar__item">
              <MapPin size={13} aria-hidden="true" />
              <span>Lagos State, Nigeria</span>
            </span>
            <a
              href={siteConfig.contact.phoneHref}
              className="utility-bar__item"
            >
              <Phone size={13} aria-hidden="true" />
              <span className="mono">{siteConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="utility-bar__item"
            >
              <Mail size={13} aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container site-header__inner">
          <Link to="/" className="brand-link">
            <span className="brand-link__mark-wrap">
              <img
                src={siteConfig.assets.logo}
                alt={siteConfig.assets.logoAlt}
                width={40}
                height={34}
                className="brand-link__mark"
              />
            </span>
            <span className="brand-link__text">
              <span className="brand-link__name">{siteConfig.shortName}</span>
              <span className="brand-link__sub">Resources Nigeria Ltd.</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {MAIN_NAVIGATION.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className="desktop-nav__link"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <WhatsAppButton
              intent="general"
              label="Direct Enquiry"
              size="sm"
              variant="primary"
              ctaType="header_whatsapp"
              className="header-cta"
            />
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation isOpen={menuOpen} onClose={closeMenu} />
    </>
  );
}
