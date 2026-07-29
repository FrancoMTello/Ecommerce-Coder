

import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";
import Cart from "../components/Cart";

export default function CartPage() {
  const { cart, removeItem, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <main className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Carrito</h1>
        <p>Tu carrito esta vacio.</p>
        <Link to="/" className="w-fit rounded bg-slate-900 px-4 py-2 font-semibold text-white">
          Ver catalogo
        </Link>
      </main>
    );
  }

  return (
    <main className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Carrito</h1>
        <button type="button" onClick={clearCart} className="rounded border border-slate-300 px-4 py-2">
          Vaciar carrito
        </button>
      </div>

      <section className="flex flex-col gap-4">
        {cart.map((item) => (
          <article key={item.id} className="grid gap-4 rounded border border-slate-200 p-4 md:grid-cols-[120px_1fr_auto]">
            <img
              src={item.image || "https://picsum.photos/300/300"}
              alt={item.name}
              className="h-28 w-28 rounded object-cover"
            />
            <div>
              <h2 className="text-lg font-semibold">{item.name}</h2>
              <p>Cantidad: {item.quantity}</p>
              <p>Precio unitario: ${item.price}</p>
              <p>Subtotal: ${item.price * item.quantity}</p>
            </div>
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="h-fit rounded border border-red-300 px-4 py-2 text-red-700"
            >
              Eliminar
            </button>
          </article>
        ))}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        <p className="text-2xl font-bold">Total: ${totalPrice}</p>
        <Link to="/checkout" className="rounded bg-slate-900 px-4 py-2 font-semibold text-white">
          Ir al checkout
        </Link>
      </div>
      <h1 className="text-3xl font-bold">Carrito</h1>
      <Cart />
    </main>
  )}