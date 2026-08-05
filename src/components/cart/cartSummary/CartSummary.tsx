// components/cart/CartSummary.tsx

import { Link } from "react-router-dom";

interface CartSummaryProps {
  totalPrice: number;
}

export default function CartSummary({
  totalPrice,
}: CartSummaryProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
      <p className="text-2xl font-bold">
        Total: ${totalPrice}
      </p>

      <Link
        to="/checkout"
        className="rounded bg-slate-900 px-4 py-2 font-semibold text-white"
      >
        Ir al checkout
      </Link>
    </div>
  );
}