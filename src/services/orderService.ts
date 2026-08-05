
import { db } from "../firebase/config";
import type { Buyer, OrderItem } from "../types/Order";


import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  updateDoc,
  increment,
} from "firebase/firestore";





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

  for (const item of items) {
    const productRef = doc(db, "products", item.id);

    await updateDoc(productRef, {
      stock: increment(-item.quantity),
    });
  }

  return orderRef.id;
};