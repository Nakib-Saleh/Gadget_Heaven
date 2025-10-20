import { useEffect, useState } from "react";
import Product from "../Product/Product";

const Products = () => {
  const [filter, setFilter] = useState("All");
  const [allProducts, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  useEffect(()=>{
    fetch("/data.json")
      .then(res => res.json())
      .then(data => {setProducts(data); setFiltered(data)});
  },[])
  
  

  const catagories = [
    "All",
    "Smartphones",
    "Laptops",
    "Headphones",
    "Smartwatches",
    "Gaming Consoles",
    "Tablets",
    "Accessories",
    "Test"
  ];

  let onFilterClick = (cata) => {
    setFilter(cata);
    if (cata === "All") {
      setFiltered(allProducts); // Show all products if "All" is selected
    } else {
      setFiltered(allProducts.filter(pro => pro.category === cata)); // Filter based on selected category
    }
  };

  return (
    <div className="mt-96 mb-20">
      <h1 className="text-3xl font-bold text-center mb-7">
        Explore Cutting-Edge Gadgets
      </h1>
      <div className="md:flex justify-between">
        {/*-----------------------Side Menu------------------ */}
        <div>
          <ul className="menu bg-base-200 gap-2 w-56 rounded-2xl text-lg">
            {catagories.map((c, idx) => (
              <li
                key={idx}
                onClick={() => {
                  onFilterClick(c);
                }}
              >
                <a className={ c===filter ? "active" : "" }>{c}</a>
              </li>
            ))}
          </ul>
        </div>
        {/* ------------- Product Card ---------------------- */}
        <div className=" ml-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3 mx-auto">
            {
              filtered.length == 0 ? <h1 className="text-3xl font-bold text-center">No Product Available</h1> 
              :
              filtered.map( product => <Product product={product} key={product.product_id}></Product>)
            }
        </div>
      </div>
    </div>
  );
};

export default Products;
