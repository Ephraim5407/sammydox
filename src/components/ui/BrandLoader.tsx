import { siteConfig } from "../../config/site";

interface BrandLoaderProps {
  variant?: "overlay" | "page";
  closing?: boolean;
  label?: string;
}

export function BrandLoader({
  variant = "page",
  closing = false,
  label = "Loading",
}: BrandLoaderProps) {
  const isOverlay = variant === "overlay";

  return (
    <div
      className={[
        "brand-loader",
        isOverlay ? "brand-loader--overlay" : "brand-loader--page",
        closing ? "brand-loader--closing" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      role="status"
      aria-live="polite"
      aria-label={`${siteConfig.shortName} — ${label}`}
    >
      {!isOverlay && <div className="brand-loader__top-bar" aria-hidden="true" />}

      <div className="brand-loader__core">
        <div className="brand-loader__lockup">
          <div className="brand-loader__logo-frame">
            <img
              src={siteConfig.assets.logo}
              alt={siteConfig.assets.logoAlt}
              width={48}
              height={40}
              className="brand-loader__logo"
            />
          </div>

          <div className="brand-loader__text">
            <span className="brand-loader__name">{siteConfig.shortName}</span>
            <span className="brand-loader__sub">Resources Nigeria Limited</span>
          </div>
        </div>

        <div className="brand-loader__progress-track" aria-hidden="true">
          <div className="brand-loader__progress-bar" />
        </div>
      </div>
    </div>
  );
}
