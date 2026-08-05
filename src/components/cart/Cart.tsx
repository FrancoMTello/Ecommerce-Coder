

import { Link } from "react-router-dom";


import { useCart } from "../../context/CartProvider";
import CartItemRow from "./cartItemRow/CartItemRow";
import CartSummary from "./cartSummary/CartSummary";

export default function Cart() {
  const {
    cart,
    removeItem,
    clearCart,
    totalPrice,
  } = useCart();

  if (cart.length === 0) {
    return (
      <section className="flex flex-col gap-4">
        <p>Tu carrito está vacío.</p>

        <Link
          to="/"
          className="w-fit rounded bg-slate-900 px-4 py-2 font-semibold text-white"
        >
          Ver catálogo
        </Link>
      </section>
    );
  }
  console.log(cart);

  return (
    <section className="flex flex-col gap-6">

      <div className="flex justify-between">
        <p className="text-lg font-semibold">
          Productos agregados
        </p>

        <button
          onClick={clearCart}
          className="rounded border border-slate-300 px-4 py-2"
        >
          Vaciar carrito
        </button>
      </div>

      <table className="w-full">

        <thead>
          <tr>
            <th>Producto</th>
            <th>Cantidad</th>
            <th>Precio</th>
            <th>Subtotal</th>
            <th></th>
          </tr>
        </thead>

        <tbody>

          {cart.map((item) => (
            <CartItemRow
              key={item.id}
              item={item}
              removeItem={removeItem}
            />
          ))}

        </tbody>

      </table>

      <CartSummary totalPrice={totalPrice} />

    </section>
  );
}