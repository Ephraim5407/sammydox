import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  align?: "left" | "center";
  headingLevel?: "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  align = "left",
  headingLevel = "h2",
}: SectionHeadingProps) {
  const HeadingTag = headingLevel;

  const cls = [
    "section-heading",
    action ? "section-heading--split" : "",
    align === "center" ? "section-heading--center" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls}>
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <HeadingTag className="section-heading__title">{title}</HeadingTag>
        {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
