import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { ArrowLeft, Info } from "lucide-react";
import { getProductBySlug, getRelatedProducts } from "../data/products";
import { siteConfig } from "../config/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import {
  buildBreadcrumbJsonLd,
  buildOrganizationJsonLd,
  buildProductJsonLd,
  buildVideoObjectsJsonLd,
} from "../lib/seo";
import { trackEvent } from "../lib/analytics";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";
import { ProductGallery } from "../components/products/ProductGallery";
import { ProductGrid } from "../components/products/ProductGrid";
import { WhatsAppButton } from "../components/conversion/WhatsAppButton";
import { Button } from "../components/ui/Button";
import { SectionHeading } from "../components/ui/SectionHeading";
import { MediaShowcase } from "../components/ui/MediaShowcase";
import { NotFoundPage } from "./NotFoundPage";

const AUDIENCE_LABELS: Record<string, string> = {
  individual: "Individual Buyers",
  retailer: "Retailers",
  wholesaler: "Wholesalers",
  distributor: "Distributors",
};

export function ProductDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  useDocumentTitle({
    title: product
      ? `${product.name} | ${siteConfig.shortName}`
      : `Product Not Found | ${siteConfig.shortName}`,
    description:
      product?.shortDescription ||
      `Enquire with ${siteConfig.name} for confirmed product details, availability, and pricing.`,
    path: product ? `/products/${product.slug}` : `/products/${slug}`,
    ogImage: product?.image,
    ogImageAlt: product?.imageAlt,
    ogType: product ? "product" : "website",
    keywords: product
      ? `${product.name}, ${product.category}, Sammydox Nigeria, ${siteConfig.shortName}`
      : undefined,
    robots: product ? "index, follow, max-image-preview:large" : "noindex, follow",
    jsonLd: product
      ? [
          buildOrganizationJsonLd(),
          buildProductJsonLd(product),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path: `/products/${product.slug}` },
          ]),
          ...(product.slug === "sat-passenger-tricycle"
            ? buildVideoObjectsJsonLd()
            : []),
        ]
      : null,
  });

  useEffect(() => {
    if (product) {
      trackEvent("product_view", {
        productSlug: product.slug,
        category: product.category,
      });
    }
  }, [product]);

  if (!product) {
    return <NotFoundPage />;
  }

  const galleryImages =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [{ src: product.image, alt: product.imageAlt }];

  const related = getRelatedProducts(product);

  return (
    <>
      <section className="section" style={{ paddingTop: "2rem" }}>
        <div className="container">
          <Breadcrumbs
            items={[
              { label: "Home", to: "/" },
              { label: "Products", to: "/products" },
              { label: product.name },
            ]}
          />

          <div className="product-detail">
            <ProductGallery images={galleryImages} />

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <div>
                <span className="eyebrow">{product.category}</span>
                <h1 className="page-header__title" style={{ marginTop: "0.4rem" }}>
                  {product.name}
                </h1>
              </div>

              <p className="prose" style={{ color: "var(--color-ink-muted)" }}>
                {product.description ||
                  product.shortDescription ||
                  "Contact Sammydox for confirmed details about this product."}
              </p>

              {product.specifications && product.specifications.length > 0 && (
                <table className="facts-table" aria-label="Product specifications">
                  <tbody>
                    {product.specifications.map((spec) => (
                      <tr key={spec.label}>
                        <th scope="row">{spec.label}</th>
                        <td>{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              <div className="info-box">
                <Info size={18} className="info-box__icon" aria-hidden="true" />
                <div className="info-box__content">
                  <strong>Confirmed Pricing &amp; Stock Upon Enquiry</strong>
                  <span>
                    Current unit pricing, stock status, and delivery options are
                    confirmed directly through Sammydox before ordering.
                  </span>
                </div>
              </div>

              {product.audience && product.audience.length > 0 && (
                <div>
                  <p
                    style={{
                      fontSize: "var(--text-2xs)",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "var(--color-ink-subtle)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Suitable Enquiry Channels
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {product.audience.map((aud) => (
                      <span key={aud} className="audience-pill">
                        {AUDIENCE_LABELS[aud] ?? aud}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", paddingTop: "0.25rem" }}>
                <WhatsAppButton
                  intent="product"
                  productName={product.name}
                  productSlug={product.slug}
                  label={`Enquire about ${product.name}`}
                  variant="primary"
                  ctaType="product_detail_whatsapp"
                />
                <WhatsAppButton
                  intent="wholesale"
                  productSlug={product.slug}
                  label="Request Wholesale Quote"
                  variant="secondary"
                  ctaType="product_detail_wholesale"
                />
              </div>

              <div style={{ paddingTop: "0.25rem" }}>
                <Button as="link" to="/products" variant="ghost" size="sm">
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>Back to All Products</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {product.slug === "sat-passenger-tricycle" && (
        <section className="section section--surface" aria-label="Unit inspection videos">
          <div className="container">
            <SectionHeading
              eyebrow="Video Inspection"
              title="Factory & Warehouse Walkaround"
              subtitle="Review live video inspections of our yellow SAT passenger tricycles before enquiring."
            />
            <MediaShowcase />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section section--surface" aria-label="Related products">
          <div className="container">
            <SectionHeading
              eyebrow="Same Category"
              title={`More in ${product.category}`}
            />
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
