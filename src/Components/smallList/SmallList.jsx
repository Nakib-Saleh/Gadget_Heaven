import { useContext } from "react";
import { CartContext, WsihContext } from "../Root/Root";
import { useLocation } from "react-router-dom";

const SmallList = ({ p }) => {
  const { product_id, product_title, product_image, price, description, rating } = p;
  const [cart, addToCart, removeFromCart] = useContext(CartContext);
  const [wish, addToWish, removeFromWish] = useContext(WsihContext);

  const location = useLocation();

  return (
    <div className="card bg-base-100 flex justify-between flex-row items-center shadow-xl pr-4 mb-5">
      <figure className="px-10 max-w-[224px]">
        <img src={product_image} alt={product_title} className="rounded-xl" />
      </figure>
      <div className="card-body flex">
        <h2 className="card-title">{product_title}</h2>
        <p>{description}</p>
        <p>
          <strong>Price:</strong> ${price}
        </p>
        <p>
          <strong>Rating:</strong> {rating} ⭐
        </p>
        {
          location.pathname === "/dashboard/wishlist" && 
          <button onClick={()=> {
            addToCart(product_id);
            removeFromWish(product_id);
          } } 
          className=" bg-[#9538E2]  w-32 p-3 text-white font-bold text-md rounded-full">Add To Cart</button>
        }
      </div>
      <div className="card-actions">
        <button
          onClick={() =>
            location.pathname === "/dashboard/cart"
              ? removeFromCart(product_id)
              : removeFromWish(product_id)
          }
          className="hover:text-red-700"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-6"
          >
            <path
              fillRule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 1 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SmallList;
