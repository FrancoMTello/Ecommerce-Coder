

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ItemCount from "../components/ItemContainer/itemCount/ItemCount";
import { useCart } from "../context/CartProvider";

import { getProductById } from "../services/productService";
import type { Product } from "../types/Product";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addItem, isInCart, getItemQuantity } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const loadProduct = async () => {
      try {
        console.log("ID recibido desde la URL:", id);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError("Error al cargar el producto");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  const handleAdd = (quantity: number) => {
    if (product) {
      addItem(product, quantity);
    }
  };

  if (loading) return <p>Cargando producto...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!product) return <p>Producto no encontrado.</p>;

  const quantityInCart = getItemQuantity(product.id);
  const availableStock = product.stock - quantityInCart;

  return (
    
    <main className="grid gap-8 md:grid-cols-2">
      <img
        src={`/images/${product.image}`}
        alt={product.name}
        className="aspect-square w-full rounded object-cover"
      />

      <section className="flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase text-slate-500">{product.category}</p>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-slate-700">{product.description}</p>
        <p className="text-2xl font-bold">${product.price}</p>
        <p className="text-sm text-slate-600">Stock disponible: {availableStock}</p>

        {isInCart(product.id) ? (
          <div className="flex flex-wrap gap-3">
            <Link
              to="/carrito"
              className="rounded bg-slate-900 px-4 py-2 font-semibold text-white"
            >
              Terminar compra
            </Link>
            <Link to="/" className="rounded border border-slate-300 px-4 py-2 font-semibold">
              Seguir comprando
            </Link>
          </div>
        ) : (
          <ItemCount stock={availableStock} onAdd={handleAdd} />
        )}
      </section>
    </main>
  )
}
