import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { X } from "lucide-react";
import { MAIN_NAVIGATION } from "../../data/navigation";
import { siteConfig } from "../../config/site";
import { WhatsAppButton } from "../conversion/WhatsAppButton";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="mobile-nav-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="mobile-nav-panel">
        <div className="mobile-nav-panel__top">
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
            <span className="brand-link__mark-wrap" style={{ width: "36px", height: "32px" }}>
              <img
                src={siteConfig.assets.logo}
                alt=""
                width={30}
                height={26}
                className="brand-link__mark"
              />
            </span>
            <span style={{ fontWeight: 700, color: "var(--color-navy-950)", fontFamily: "var(--font-display)" }}>
              {siteConfig.shortName}
            </span>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="menu-toggle"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mobile-nav-body">
          <nav aria-label="Mobile primary navigation">
            <ul className="mobile-nav-list">
              {MAIN_NAVIGATION.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className="mobile-nav-link"
                    onClick={onClose}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mobile-nav-footer">
          <span className="mobile-nav-footer__label">Direct Business Enquiry</span>
          <WhatsAppButton
            intent="general"
            label="WhatsApp Sammydox"
            variant="primary"
            ctaType="mobile_nav_whatsapp"
          />
          <a
            href={siteConfig.contact.phoneHref}
            className="btn btn--secondary btn--sm"
          >
            Call {siteConfig.contact.phoneDisplay}
          </a>
          <p style={{ fontSize: "var(--text-xs)", color: "var(--color-ink-muted)" }}>
            RC {siteConfig.legal.rcNumber} · {siteConfig.contact.email}
          </p>
        </div>
      </div>
    </div>
  );
}
