import { Globe, Instagram, Linkedin, Youtube, Facebook } from "lucide-react";
import { getConfiguredSocialLinks } from "../../config/site";
import { trackEvent } from "../../lib/analytics";
import type { SocialPlatform } from "../../types/site";

interface SocialLinksProps {
  tone?: "light" | "dark";
}

function PlatformIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "facebook":
      return <Facebook size={16} aria-hidden="true" />;
    case "instagram":
      return <Instagram size={16} aria-hidden="true" />;
    case "linkedin":
      return <Linkedin size={16} aria-hidden="true" />;
    case "youtube":
      return <Youtube size={16} aria-hidden="true" />;
    case "tiktok":
    default:
      return <Globe size={16} aria-hidden="true" />;
  }
}

/**
 * Renders only verified, owner-configured social links.
 * Returns null if no verified profiles are configured yet.
 */
export function SocialLinks({ tone = "light" }: SocialLinksProps) {
  const links = getConfiguredSocialLinks();

  if (links.length === 0) {
    return null;
  }

  return (
    <ul
      className={
        tone === "dark" ? "social-links social-links--dark" : "social-links"
      }
      aria-label="Official social media profiles"
    >
      {links.map((item) => (
        <li key={item.platform}>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-links__anchor"
            aria-label={`Visit Sammydox on ${item.label} (opens in a new tab)`}
            onClick={() =>
              trackEvent("social_link_click", { platform: item.platform })
            }
          >
            <PlatformIcon platform={item.platform} />
            <span>{item.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
