import { Link } from "react-router-dom";
import type { Product } from "../../../types/Product";
import {useState} from "react"


interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [loaded, setLoaded] = useState(false);
 

  return (
    
    <article className="rounded-xl border shadow-md overflow-hidden">

      {!loaded && (
        <div className="h-60 w-full animate-pulse bg-slate-200" />
      )}

      <img
      src={`/images/${product.image}`}
      alt={product.name}
      className={`w-full h-64 object-contain transition-transform duration-300 hover:scale-105 ${
    loaded ? "block" : "hidden" 
  }`}
      onLoad={() => {
        setLoaded(true);
  }}
  onError={(e) => {
    console.log("No encontró:", e.currentTarget.src);
  }}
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
