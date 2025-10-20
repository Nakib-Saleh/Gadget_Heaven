import { Outlet, useNavigation } from "react-router-dom";
import Footer from "../Footer/Footer";
import Navbar from "../NavBar/Navbar";
import { createContext, useEffect, useState } from "react";
import {
  addToCartLs,
  addToWishlistLs,
  getCartList,
  getWishList,
  removeFromCartLs,
  removeFromWishlistLs,
} from "../../Utils/localStorage";

export const CartContext = createContext();
export const WsihContext = createContext();

const Root = () => {
  const navigation = useNavigation();

  const [cart, setCart] = useState([]); // pro id
  const [wish, setWish] = useState([]); // pro id

  useEffect(() => {
    setCart(getCartList());
    setWish(getWishList());
  }, []);

  // console.log(cart);
  let addToCart = (id) => {
    if (!cart.includes(id)) {
      setCart([...cart, id]);
      addToCartLs(id);
    } else {
      console.log("already in cart");
    }
  };

  let removeFromCart = (id) => {
    if (cart.includes(id)) {
      setCart((prev) => {
        return prev.filter((p) => p !== id);
      });
      removeFromCartLs(id);
    } else {
      console.log("No product in cart");
    }
  };

  let addToWish = (id) => {
    if (!wish.includes(id)) {
      setWish([...wish, id]);
      addToWishlistLs(id);
    } else {
      console.log("already in WishList");
    }
  };

  let removeFromWish = (id) => {
    if (wish.includes(id)) {
      setWish((prev) => {
        return prev.filter((p) => p !== id);
      });
      removeFromWishlistLs(id);
    } else {
      console.log("No product in WishList");
    }
  };

  return (
    <div className="min-h-screen">
      <CartContext.Provider value={[cart, addToCart, removeFromCart]}>
        <WsihContext.Provider value={[wish, addToWish, removeFromWish]}>
          <Navbar></Navbar>
          <body className="max-w-7xl mx-auto">
            {navigation.state === "loading" ? (
              <div className="text-center mt-96">
                <span className="loading loading-spinner loading-lg"></span>
              </div>
            ) : (
              <Outlet></Outlet>
            )}
          </body>
          <Footer></Footer>
        </WsihContext.Provider>
      </CartContext.Provider>
    </div>
  );
};

export default Root;
