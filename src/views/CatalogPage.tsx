

import { useEffect } from "react";
import { getProducts } from "../services/productService";
import ProductGrid from "../components/productGrid/ProductGrid";


export default function CatalogPage() {
  useEffect(() => {
  getProducts();
}, []);

  return (
      <main>
        <h1 className="text-3xl font-bold">Productos</h1>
        
        <ProductGrid />

    </main>
  )
}
