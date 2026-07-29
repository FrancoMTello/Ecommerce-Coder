import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import type { Product } from "../types/Product";

export function useProducts(category?: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await getProducts(category);
        setProducts(data);
      } catch (err) {
        console.error("Error completo:", err);
        setError("Error al cargar productos");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [category]);

  return {
    products,
    loading,
    error,
  };
}
