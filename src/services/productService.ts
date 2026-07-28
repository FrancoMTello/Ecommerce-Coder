import {
  collection,
  getDocs,
  doc,
  getDoc
} from "firebase/firestore";
import { db } from "../firebase/config";

import type { Product } from "../types/Product";

export const getProducts = async (): Promise<Product[]>  => {
  const snapshot = await getDocs(collection(db, "products"));
   console.log(snapshot.docs);

  return snapshot.docs.map((doc) => ({
  id: doc.id,
  ...(doc.data() as Omit<Product, "id">),
}));
};

export const getProductById = async (id: string) => {
  const productRef = doc(db, "products", id);

  const snapshot = await getDoc(productRef);

  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...snapshot.data(),
  };
};