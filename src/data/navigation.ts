import type { NavItem } from "../types/site";

export const MAIN_NAVIGATION: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Wholesale & Distribution", to: "/wholesale-distribution" },
  { label: "Sourcing & Importation", to: "/sourcing-importation" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: "About Sammydox", to: "/about" },
  { label: "Wholesale & Distribution", to: "/wholesale-distribution" },
  { label: "Sourcing & Importation", to: "/sourcing-importation" },
  { label: "Contact", to: "/contact" },
  { label: "Privacy Notice", to: "/privacy" },
];

export const FOOTER_CATALOGUE_LINKS: NavItem[] = [
  { label: "All Products", to: "/products" },
  { label: "SAT Passenger Tricycle", to: "/products/sat-passenger-tricycle" },
  { label: "Hydraulic Cargo Tricycle", to: "/products/hydraulic-tipping-cargo-tricycle" },
  { label: "Foton View C2 Van", to: "/products/foton-view-c2-van" },
  { label: "Assorted Footwear", to: "/products/assorted-footwear-lot" },
];
