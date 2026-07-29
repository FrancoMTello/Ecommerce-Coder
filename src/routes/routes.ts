
import { createBrowserRouter } from "react-router-dom";
import Login from "../views/auth/Login"
import Registro from "../views/auth/Registro";
import CatalogPage from "../views/CatalogPage";

import FavoritesPage from "../views/FavoritesPage";

import Layout from "../components/layout/Layout";
import ProductDetailPage from "../views/ProductDetailPage"
import PerfilPage from "../views/PerfilPage";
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
        {path:"/favorites",
        Component: FavoritesPage,
        index: true
      },
        {path:"/perfil",
        Component: PerfilPage,
        index: true
      },
    ]
  },
    {
    path: "/login",
    Component: Login,
  },
    {
    path: "/registro",
    Component: Registro,
  },
]);
