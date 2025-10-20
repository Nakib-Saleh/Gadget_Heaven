import { useContext } from "react";
import { useLoaderData } from "react-router-dom";
import { CartContext, WsihContext } from "../Root/Root";

const Details = () => {
  let product = useLoaderData();
  const [cart, addToCart, removeFromCart] = useContext(CartContext);
  const [wish, addToWish, removeFromWish] = useContext(WsihContext);

  const {
    product_id,
    product_title,
    product_image,
    category,
    price,
    description,
    specification,
    availability,
    rating,
  } = product;

  return (
    <div>
      {/* Header Section */}
      <div className="h-[363px] w-full bg-[#9538E2] text-center text-white p-12">
        <h1 className="text-3xl font-bold mb-4">Product Details</h1>
        <p>
          Explore the latest gadgets that will take your experience to the next
          level. From smart devices to the coolest accessories, we have it all!
        </p>
      </div>

      <div className="max-w-4xl mx-auto md:mt-[-150px] bg-white shadow-lg rounded-lg p-8 flex items-center gap-6">
        <div className="w-60 h-60 bg-gray-200 rounded-lg">
          <img src={product_image} alt="" />
        </div>

        <div className="flex-1">
          <h2 className="text-2xl font-bold">{product_title}</h2>
          <p className="text-lg font-semibold text-gray-700">
            Price: <span className="text-black">${price}</span>
          </p>
          <p className="text-green-600 font-medium mt-2">
            {availability ? "In Stock" : "Out of Stock"}
          </p>
          <p className="mt-4 text-gray-600">{description}</p>

          {/* Specifications */}
          <h3 className="mt-4 font-semibold text-xl">Specification:</h3>
          <ul className="list-decimal list-inside text-gray-700">
            {specification.map((spec, index) => (
              <li key={index}>{spec}</li>
            ))}
          </ul>

          <div className="flex items-center mt-4">
            <span className="text-lg font-semibold">Rating</span>
            <div className="flex ml-2 text-yellow-500">
              {Array.from({ length: Math.floor(rating) }).map((_, index) => (
                <span key={index}>⭐</span>
              ))}
            </div>
            <span className="ml-2 text-gray-600">{rating}</span>
          </div>

          {/* Buttons */}
          <div className="mt-6 flex gap-4">
            <button
              onClick={() => addToCart(product_id)}
              className="bg-[#9538E2] text-white px-6 py-2 rounded-lg flex items-center gap-2"
            >
              {cart.includes(product_id) ? "Already in Cart" : "Add to Cart"}
            </button>
            <button
              onClick={() => addToWish(product_id)}
              className="text-gray-600 text-2xl"
            >
              {wish.includes(product_id) ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-6"
                >
                  <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
                </svg>
              ) : (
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
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Details;
