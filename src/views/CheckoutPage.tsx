
import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";
import { createOrder } from "../services/orderService";
import type { Buyer } from "../types/Order";

export default function CheckoutPage() {
  const { cart, totalPrice, clearCart } = useCart();
  const [buyer, setBuyer] = useState<Buyer>({
    name: "",
    email: "",
    phone: "",
  });
  const [orderId, setOrderId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (cart.length === 0) {
      setError("No hay productos en el carrito.");
      return;
    }

    if (!buyer.name.trim() || !buyer.email.trim() || !buyer.phone.trim()) {
      setError("Completa todos los datos del comprador.");
      return;
    }

    try {
      setSubmitting(true);
      const id = await createOrder({
        buyer,
        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        total: totalPrice,
      });
      setOrderId(id);
      clearCart();
    } catch (err) {
      setError("No pudimos generar la orden. Intentalo nuevamente.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (orderId) {
    return (
      <main className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Compra confirmada</h1>
        <p>Tu numero de orden es: <strong>{orderId}</strong></p>
        <Link to="/" className="w-fit rounded bg-slate-900 px-4 py-2 font-semibold text-white">
          Volver al catalogo
        </Link>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p>Tu carrito esta vacio.</p>
        <Link to="/" className="w-fit rounded bg-slate-900 px-4 py-2 font-semibold text-white">
          Ver catalogo
        </Link>
      </main>
    );
  }

  return (
    <main className="grid gap-8 md:grid-cols-[1fr_320px]">
      <section>
        <h1 className="mb-6 text-3xl font-bold">Checkout</h1>
        <form onSubmit={handleSubmit} className="flex max-w-lg flex-col gap-4">
          <label className="flex flex-col gap-2">
            Nombre
            <input
              type="text"
              value={buyer.name}
              onChange={(event) => setBuyer({ ...buyer, name: event.target.value })}
              className="rounded border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-2">
            Email
            <input
              type="email"
              value={buyer.email}
              onChange={(event) => setBuyer({ ...buyer, email: event.target.value })}
              className="rounded border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="flex flex-col gap-2">
            Telefono
            <input
              type="tel"
              value={buyer.phone}
              onChange={(event) => setBuyer({ ...buyer, phone: event.target.value })}
              className="rounded border border-slate-300 px-3 py-2"
            />
          </label>
          {error && <p className="text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="w-fit rounded bg-slate-900 px-4 py-2 font-semibold text-white disabled:bg-slate-400"
          >
            {submitting ? "Generando orden..." : "Confirmar compra"}
          </button>
        </form>
      </section>

      <aside className="h-fit rounded border border-slate-200 p-4">
        <h2 className="mb-3 text-xl font-bold">Resumen</h2>
        <ul className="flex flex-col gap-2">
          {cart.map((item) => (
            <li key={item.id} className="flex justify-between gap-4">
              <span>{item.name} x {item.quantity}</span>
              <span>${item.price * item.quantity}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 border-t border-slate-200 pt-4 text-xl font-bold">
          Total: ${totalPrice}
        </p>
      </aside>
    </main>
  )
}
