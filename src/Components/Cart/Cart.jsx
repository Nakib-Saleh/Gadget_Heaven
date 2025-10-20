import { useContext, useEffect, useState } from "react";
import { CartContext } from "../Root/Root";
import { Link, useLoaderData } from "react-router-dom";
import SmallList from "../smallList/smallList";
import tick from "../../assets/Group.png";

const Cart = () => {
  const [cart, addToCart, removeFromCart] = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [sort, setSort] = useState("");

  const allProducts = useLoaderData();

  useEffect(() => {
    let filtered = allProducts.filter((product) =>
      cart.includes(product.product_id)
    );
    setProducts(filtered);
  }, [allProducts, cart]);

  /* let priceT = 0;
  products.forEach( pro => {
    return priceT+= pro.price;
  })  */
  let priceT = products.reduce((total, pro) => total + pro.price, 0);

  const handleSort = (sortType) => {
    setSort(sortType);

    if (sortType === "Price") {
      const sortedProductsList = [...products].sort(
        (a, b) => a.price - b.price
      );
      setProducts(sortedProductsList);
    }

    if (sortType === "Ratings") {
      const sortedProductsList = [...products].sort(
        (a, b) => a.rating - b.rating
      );
      setProducts(sortedProductsList);
    }
  };

  return (
    <div className="mt-10 mb-20">
      <div className="flex justify-between p-7">
        <h1 className="text-2xl font-bold">Cart</h1>
        <div className="felx inline-flex items-center gap-7">
          <p className="text-lg font-bold">Total Price: ${priceT}</p>
          <div className="dropdown dropdown-hover ">
            <div tabIndex={0} role="button" className="btn m-1 rounded-full px-4 text-lg font-bold">
              Sort
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 13.5V3.75m0 9.75a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m0 3.75V16.5m12-3V3.75m0 9.75a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m0 3.75V16.5m-6-9V3.75m0 3.75a1.5 1.5 0 0 1 0 3m0-3a1.5 1.5 0 0 0 0 3m0 9.75V10.5"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-[1] w-52 p-2 shadow"
            >
              <li
                onClick={() => {
                  handleSort("Price");
                }}
              >
                <a>Sort By Price</a>
              </li>
              <li
                onClick={() => {
                  handleSort("Ratings");
                }}
              >
                <a>Sort By Rating</a>
              </li>
            </ul>
          </div>
          <button
            className="btn btn-primary rounded-full px-4 text-lg font-bold"
            onClick={() => document.getElementById("my_modal_1").showModal()}
          >
            {" "}
            Purchase
          </button>
          <dialog id="my_modal_1" className="modal">
            <div className="modal-box flex flex-col gap-3 items-center">
              <figure>
                <img src={tick} />
              </figure>
              <p className="py-4 text-2xl font-bold">Payment Successfull</p>
              <small >Thank you for Purchasing</small>
              <small>Total: ${priceT}</small>
              <div className="modal-action">
                <form method="dialog">
                  {/* if there is a button in form, it will close the modal */}
                  <Link to={"/"}>
                    <button
                      onClick={() => {
                        products.forEach((p) => removeFromCart(p.product_id));
                      }}
                      className="btn"
                    >
                      Close
                    </button>
                  </Link>
                </form>
              </div>
            </div>
          </dialog>
        </div>
      </div>
      {products.map((p) => (
        <SmallList p={p} key={p.product_id}></SmallList>
      ))}
    </div>
  );
};

export default Cart;
