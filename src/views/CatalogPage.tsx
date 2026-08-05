
import { useParams } from "react-router-dom";
import ProductGrid from "../components/product/productGrid/ProductGrid";
import { useProducts } from "../hooks/useProducts";


export default function CatalogPage() {
  const { categoryId } = useParams();
  const { products, loading, error } = useProducts(categoryId);

  return (
      <main>
        <h1 className="mb-6 text-3xl font-bold">
          {categoryId ? `Categoria: ${categoryId}` : "Productos"}
        </h1>
        
        {loading && <p>Cargando productos...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {!loading && !error && products.length === 0 && (
          <p>No hay productos disponibles.</p>
        )}
        {!loading && !error && products.length > 0 && (
          <ProductGrid products={products} />
        )}

    </main>
  )
}
