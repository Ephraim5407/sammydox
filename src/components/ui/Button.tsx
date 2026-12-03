import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export type ButtonVariant =
  | "primary"
  | "gold"
  | "whatsapp"
  | "secondary"
  | "outline-light"
  | "ghost";

interface BaseProps {
  variant?: ButtonVariant;
  size?: "lg" | "md" | "sm";
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseProps & {
  as?: "button";
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
};

type ButtonAsLink = BaseProps & {
  as: "link";
  to: string;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className = "", children } = props;
  const classes = [
    "btn",
    `btn--${variant}`,
    size === "sm" ? "btn--sm" : size === "lg" ? "btn--lg" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (props.as === "link") {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
