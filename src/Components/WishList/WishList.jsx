import { useContext, useEffect, useState } from "react";
import { WsihContext } from "../Root/Root";
import { useLoaderData } from "react-router-dom";
import SmallList from "../smallList/smallList";

const WishList = () => {
    const [wish,addToWish, removeFromWish] = useContext(WsihContext);
    const [products, setProducts] = useState([]);

    const allProducts = useLoaderData();

    useEffect(()=>{
        let filtered =allProducts.filter(product => wish.includes(product.product_id));
        setProducts(filtered);
      },[allProducts,wish])
    
      return (
        <div className="mt-10 mb-20">
          <div>
            <h1 className="text-2xl font-bold">WishList</h1>
            <div></div>
          </div>
          {
            products.map(p => <SmallList p={p} key={p.product_id}></SmallList>)
          }
        </div>
      );
};

export default WishList;