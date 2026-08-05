import Cart from "../components/cart/Cart";



export default function CartPage() {
  return (
    <main className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Carrito</h1>

      <Cart />
    </main>
  );
}