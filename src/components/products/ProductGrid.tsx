import type { Product } from "../../types/product";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3;
}

export function ProductGrid({ products, columns = 3 }: ProductGridProps) {
  return (
    <div className={columns === 2 ? "grid-2" : "grid-3"}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
