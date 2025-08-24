import React, { useEffect, useState } from "react";
import "./Showproductreal.css"
import Categories from '../Categories/Categories'
import Showproduct from '../Showproduct/Showproduct'

const Showproductreal = () => {

    const getProductUrl = "https://fakeapi.net/products";
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const getProductbyCategory = `https://fakeapi.net/products/category/${category}`;

  const getAllProducts = async () => {
    try {
      const res = await fetch(getProductUrl, { method: "GET" });
      const data = await res.json();
      setProducts(data.data);
      console.log(data.data);
    } catch (err) {
      console.log("this is not working", err);
    }
  };
  const getProductCategory = async () => {
    try {
      const res = await fetch(getProductbyCategory, { method: "GET" });
      const data = await res.json();
      setProducts(data.data);
      console.log(data, "catetetet");
    } catch (err) {
      console.log("this is not working", err);
    }
  };

  console.log(category);

  useEffect(() => {
    if (activeIndex === 0) {
      getAllProducts();
    } else {
      getProductCategory();
    }
  }, [category]);

  return (
    <>
        <div className="product_container">
            <Categories
            setCategory={setCategory}
            activeIndex={activeIndex}
            setActiveIndex={setActiveIndex}
            />
            <div className="card_holder">
                {products.map((item) => (
                <Showproduct key={item.id} item={item} />
                ))}
            </div>
        </div>
    </>
  )
}

export default Showproductreal
