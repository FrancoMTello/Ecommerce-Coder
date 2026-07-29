import {
  collection,
  getDocs,
  doc,
  getDoc,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase/config";

import type { Product } from "../types/Product";

export const getProducts = async (category?: string): Promise<Product[]>  => {
  const productsRef = collection(db, "products");
  const productsQuery = category
    ? query(productsRef, where("category", "==", category))
    : productsRef;
  const snapshot = await getDocs(productsQuery);

  return snapshot.docs.map((doc) => ({
  id: doc.id,
  ...(doc.data() as Omit<Product, "id">),
}));
};

export const getProductById = async (id: string): Promise<Product | null> => {

  console.log("Buscando producto con ID:", id);
  const productRef = doc(db, "products", id);

  const snapshot = await getDoc(productRef);


  console.log("¿Existe?", snapshot.exists());
  if (!snapshot.exists()) return null;

  return {
    id: snapshot.id,
    ...(snapshot.data() as Omit<Product, "id">),
  };
};
