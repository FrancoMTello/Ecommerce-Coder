import { Link } from "react-router-dom";
import type { Product } from "../../types/Product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {


  console.log(product);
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

        <Link
          to={`/producto/${product.id}`}
          className="mt-4 inline-block rounded bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Ver detalle
        </Link>

      </div>

    </article>
  );
}
