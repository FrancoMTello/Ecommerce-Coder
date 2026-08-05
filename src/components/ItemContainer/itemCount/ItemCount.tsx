import { useState } from "react";

interface ItemCountProps {
  stock: number;
  initial?: number;
  onAdd: (quantity: number) => void;
}

export default function ItemCount({ stock, initial = 1, onAdd }: ItemCountProps) {
  const safeInitial = Math.min(Math.max(initial, 1), Math.max(stock, 1));
  const [quantity, setQuantity] = useState(safeInitial);
  const hasStock = stock > 0;
  const isInvalid = !hasStock || quantity < 1 || quantity > stock;

  const decrement = () => { 
    setQuantity((currentQuantity) => Math.max(1, currentQuantity - 1));
  };

  const increment = () => {
    setQuantity((currentQuantity) => Math.min(stock, currentQuantity + 1));
  };

  const handleAdd = () => {
    if (!isInvalid) {
      onAdd(quantity);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex w-fit items-center overflow-hidden rounded border border-slate-300">
        <button
          type="button"
          onClick={decrement}
          disabled={quantity <= 1 || !hasStock}
          className="h-10 w-10 font-semibold disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Restar una unidad"
        >
          -
        </button>
        <span className="grid h-10 w-12 place-items-center border-x border-slate-300">
          {hasStock ? quantity : 0}
        </span>
        <button
          type="button"
          onClick={increment}
          disabled={quantity >= stock || !hasStock}
          className="h-10 w-10 font-semibold disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Sumar una unidad"
        >
          +
        </button>
      </div>

      {!hasStock && <p className="text-sm text-red-600">Sin stock disponible.</p>}
      {hasStock && quantity === stock && (
        <p className="text-sm text-slate-600">Alcanzaste el stock disponible.</p>
      )}

      <button
        type="button"
        onClick={handleAdd}
        disabled={isInvalid}
        className="w-fit rounded bg-slate-900 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-400"
      >
        Agregar al carrito
      </button>
    </div>
  );
}
