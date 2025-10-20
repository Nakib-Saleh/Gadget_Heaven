import { Link } from "react-router-dom";

const Product = ({ product }) => {
  const {product_id, product_title, product_image, price, rating } = product;

  return (
    <div className="card bg-base-100 shadow-xl">
      <figure className="px-5 pt-5 h-48">
        <img
          src={product_image}
          alt="Shoes"
          className="rounded-xl object-cover h-full"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{product_title}</h2>
        <p>{price}</p>
        <div className="card-actions">
          <Link to={`/details/${product_id}`}><button className="btn btn-primary">See Details</button></Link>
        </div>
      </div>
    </div>
  );
};

export default Product;
