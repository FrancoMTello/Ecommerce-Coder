
import { createBrowserRouter } from "react-router-dom";

import CatalogPage from "../views/CatalogPage";



import Layout from "../components/layout/Layout";
import ProductDetailPage from "../views/ProductDetailPage"

import CheckoutPage from "../views/CheckoutPage";
import CartPage from "../views/CartPage";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children:[
      {path:"/",
        Component: CatalogPage,
        index: true
      }, 
      {
        path: "categoria/:categoryId",
        Component: CatalogPage,
      },
      {
        path: "producto/:id",
        Component: ProductDetailPage,
      },
      {
        path: "carrito",
        Component: CartPage,
      },
      {
        path: "checkout",
        Component: CheckoutPage,
      },
    ]
  },
]);
