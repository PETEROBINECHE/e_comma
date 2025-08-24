import React, { useEffect, useState } from 'react'
import "./Categories.css"

const Categories = ({ setCategory, setActiveIndex, activeIndex }) => {
    const Base_URL = "https://fakeapi.net/products/categories";
    const [categorie, setCategorie] = useState([])

    const getAllCategories = async ()=>{
        try{
            const res = await fetch(Base_URL, { method: "GET" });
            const collect = await res.json();
            setCategorie(["All", ...collect]);
            console.log(collect)
        }catch(err){
            console.log("Categorie error", err)
        }
    };

    useEffect(()=> {
        getAllCategories();
    }, [])
  return (
    <>
      <div className="categories_container">
        <div className="Categories_wrapper">
            {
              categorie?.map((items, index) => (
                <div 
                 onClick={() => {
                    setActiveIndex(index), setCategory(categorie);
                 }}
                className={`Categories_wrapper_text ${
                index === activeIndex ? "active" : ""
                }`}
                // className="Categories_wrapper_text"
                // key={index}
                >
                <span>{items}</span>
                </div>
              ))}
            
        </div>
      </div>
    </>
  )
}

export default Categories
