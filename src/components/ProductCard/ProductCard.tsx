import type { Product } from "../../types/Product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-xl border shadow-md overflow-hidden">

      <img
        src={product.image}
        alt={product.name}
        className="h-60 w-full object-cover"
      />

      <div className="p-4">

        <h2 className="text-lg font-semibold">
          {product.name}
        </h2>

        <p>
          ${product.price}
        </p>

        <button>
          Ver detalle
        </button>

      </div>

    </article>
  );
}