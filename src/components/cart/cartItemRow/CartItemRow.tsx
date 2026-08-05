// components/cart/CartItemRow.tsx

import { type CartItem } from "../../../context/CartProvider";

interface CartItemRowProps {
  item: CartItem;
  removeItem: (id: string) => void;
}

export default function CartItemRow({
  item,
  removeItem,
}: CartItemRowProps) {
    console.log(item.image);
  return (
    <tr className="border-b border-slate-100">
      <td className="py-4 pr-4">
        <div className="flex items-center gap-3">
          <img
            src={`/images/${item.image}`}
            alt={item.name}
            loading="lazy"
            className="h-16 w-16 rounded object-cover"
          />

          <span className="font-semibold">
            {item.name}
          </span>
        </div>
      </td>

      <td className="py-4 pr-4">
        {item.quantity}
      </td>

      <td className="py-4 pr-4">
        ${item.price}
      </td>

      <td className="py-4 pr-4 font-semibold">
        ${item.price * item.quantity}
      </td>

      <td className="py-4 text-right">
        <button
          onClick={() => removeItem(item.id)}
          className="rounded border border-red-300 px-4 py-2 text-red-700"
        >
          Eliminar
        </button>
      </td>
    </tr>
  );
}