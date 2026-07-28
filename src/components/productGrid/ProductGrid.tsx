import { products } from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";

export default function ProductGrid() {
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