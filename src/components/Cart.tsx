import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";

export default function Cart() {
  const { cart, removeItem, clearCart, totalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <section className="flex flex-col gap-4">
        <p>Tu carrito esta vacio.</p>
        <Link to="/" className="w-fit rounded bg-slate-900 px-4 py-2 font-semibold text-white">
          Ver catalogo
        </Link>
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-lg font-semibold">Productos agregados</p>
        <button type="button" onClick={clearCart} className="rounded border border-slate-300 px-4 py-2">
          Vaciar carrito
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="py-3 pr-4">Producto</th>
              <th className="py-3 pr-4">Cantidad</th>
              <th className="py-3 pr-4">Precio</th>
              <th className="py-3 pr-4">Subtotal</th>
              <th className="py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => (
              <tr key={item.id} className="border-b border-slate-100">
                <td className="py-4 pr-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image || "https://picsum.photos/300/300"}
                      alt={item.name}
                      className="h-16 w-16 rounded object-cover"
                    />
                    <span className="font-semibold">{item.name}</span>
                  </div>
                </td>
                <td className="py-4 pr-4">{item.quantity}</td>
                <td className="py-4 pr-4">${item.price}</td>
                <td className="py-4 pr-4 font-semibold">${item.price * item.quantity}</td>
                <td className="py-4 text-right">
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="rounded border border-red-300 px-4 py-2 text-red-700"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
        <p className="text-2xl font-bold">Total final: ${totalPrice}</p>
        <Link to="/checkout" className="rounded bg-slate-900 px-4 py-2 font-semibold text-white">
          Ir al checkout
        </Link>
      </div>
    </section>
  );
}
