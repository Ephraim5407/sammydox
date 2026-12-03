import { Link } from "react-router-dom";
import type { Product } from "../../types/product";
import { Button } from "../ui/Button";
import { WhatsAppButton } from "../conversion/WhatsAppButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const isStudioShot = product.category === "Branded Apparel";

  return (
    <article className="product-card">
      <Link
        to={`/products/${product.slug}`}
        className={
          isStudioShot
            ? "product-card__media product-card__media--studio"
            : "product-card__media"
        }
        aria-label={`View details for ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          className="product-card__img"
          loading="lazy"
          width={640}
          height={480}
        />
      </Link>

      <div className="product-card__body">
        <div className="product-card__meta-row">
          <span className="product-card__category">{product.category}</span>
          <span className="product-card__status">ENQUIRE</span>
        </div>

        <h3 className="product-card__title">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card__desc">
          {product.shortDescription ||
            "Contact Sammydox for confirmed product details and availability."}
        </p>

        <div className="product-card__footer">
          <WhatsAppButton
            intent="product"
            productName={product.name}
            productSlug={product.slug}
            label="Enquire"
            size="sm"
            variant="primary"
            ctaType="product_card_whatsapp"
          />
          <Button
            as="link"
            to={`/products/${product.slug}`}
            variant="secondary"
            size="sm"
          >
            View Details
          </Button>
        </div>
      </div>
    </article>
  );
}
