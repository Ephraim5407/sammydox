import { useEffect, useMemo, useState } from "react";
import { PRODUCT_CATEGORIES, PRODUCTS } from "../data/products";
import { siteConfig } from "../config/site";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { trackEvent } from "../lib/analytics";
import { Breadcrumbs } from "../components/navigation/Breadcrumbs";
import { ProductFilters } from "../components/products/ProductFilters";
import { ProductGrid } from "../components/products/ProductGrid";
import { EmptyState } from "../components/ui/EmptyState";
import { Button } from "../components/ui/Button";
import { EnquiryCTA } from "../components/conversion/EnquiryCTA";

export function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useDocumentTitle({
    title: `Products | ${siteConfig.name}`,
    description:
      "Browse products and general merchandise from Sammydox Resources Nigeria Limited and send a direct enquiry for availability and details.",
    path: "/products",
  });

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      if (!matchesCategory) {
        return false;
      }

      if (!query) {
        return true;
      }

      const haystack = [
        product.name,
        product.category,
        product.shortDescription ?? "",
        product.description ?? "",
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [searchQuery, selectedCategory]);

  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      return;
    }
    const timer = window.setTimeout(() => {
      trackEvent("product_search", { hasQuery: true });
    }, 500);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    trackEvent("product_category_filter", { category });
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Products" }]} />
          <span className="eyebrow">Product Catalogue</span>
          <h1 className="page-header__title">Products &amp; Merchandise</h1>
          <p className="page-header__lead">
            Explore vehicles, footwear, and branded merchandise supplied by
            Sammydox. Current availability, specifications, and unit or bulk
            pricing are confirmed directly upon enquiry.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <ProductFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            categories={PRODUCT_CATEGORIES}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />

          <p
            style={{
              marginBottom: "1.25rem",
              fontSize: "var(--text-xs)",
              fontWeight: 600,
              color: "var(--color-ink-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
            aria-live="polite"
          >
            Showing <span className="mono">{filteredProducts.length}</span>{" "}
            {filteredProducts.length === 1 ? "item" : "items"}
            {selectedCategory !== "all" ? ` · ${selectedCategory}` : ""}
          </p>

          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <EmptyState
              title="No matching products found"
              description="Try clearing your search term or selecting All Categories, or message Sammydox directly to ask about sourcing a specific item."
              action={
                <Button variant="secondary" onClick={resetFilters}>
                  Reset Filters
                </Button>
              }
            />
          )}
        </div>
      </section>

      <EnquiryCTA
        eyebrow="Looking for Specific Stock?"
        title="Need a product quote or bulk availability check?"
        description="Tell us which item or category you are looking for and whether you are buying individually or in wholesale quantity."
        intent="wholesale"
        primaryLabel="Ask About Supply"
        ctaType="products_bottom_whatsapp"
        secondaryTo="/wholesale-distribution"
        secondaryLabel="Wholesale Information"
      />
    </>
  );
}
