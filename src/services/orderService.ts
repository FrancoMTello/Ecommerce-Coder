import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/config";
import type { Buyer, OrderItem } from "../types/Order";

interface CreateOrderInput {
  buyer: Buyer;
  items: OrderItem[];
  total: number;
}

export const createOrder = async ({ buyer, items, total }: CreateOrderInput) => {
  const orderRef = await addDoc(collection(db, "orders"), {
    buyer,
    items,
    total,
    createdAt: serverTimestamp(),
  });

  return orderRef.id;
};
