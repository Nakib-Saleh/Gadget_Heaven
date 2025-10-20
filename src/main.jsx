import * as React from "react";
import * as ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "./index.css";

import Root from "./Components/Root/Root"
import ErrorPage from "./Components/ErrorPage/ErrorPage"
import Home from "./Components/Home/Home";
import Details from "./Components/Details/Details";
import Dashboard from "./Components/Dashboard/Dashboard";

import { loadProductById, loadProducts } from "./Utils/Loader";
import Cart from "./Components/Cart/Cart";
import WishList from "./Components/WishList/WishList";
import Statics from "./Components/Statics/Statics";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children:[
      {
        path:"/",
        element: <Home></Home>
      },
      {
        path:"/details/:id",
        loader: loadProductById,
        element: <Details></Details>
      },
      {
        path:"/dashboard",
        element:<Dashboard></Dashboard>,
        children:[
          {
            path:"cart",
            element: <Cart></Cart>,
            loader: loadProducts,
          },
          {
            path:"wishlist",
            loader: loadProducts,
            element: <WishList></WishList>
          }
        ]
      },
      {
        path:"/statics",
        element:<Statics></Statics>,
        loader: loadProducts,
      }
    ]
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
