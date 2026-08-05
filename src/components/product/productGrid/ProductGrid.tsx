import ProductCard from "../ProductCard/ProductCard";
import type { Product } from "../../../types/Product";

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {
        products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))
      }

    </section>
  );
}
