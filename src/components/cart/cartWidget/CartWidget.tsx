import { Link } from "react-router-dom";
import { useCart } from "../../../context/CartProvider";

export default function CartWidget() {
  const { totalItems } = useCart();

  return (
    <Link
      to="/carrito"
      className="inline-flex items-center gap-2 rounded border border-slate-300 px-3 py-2 font-semibold"
      aria-label={`Carrito con ${totalItems} unidades`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </svg>
      <span className="grid min-h-6 min-w-6 place-items-center rounded-full bg-slate-900 px-2 text-sm text-white">
        {totalItems}
      </span>
    </Link>
  );
}
