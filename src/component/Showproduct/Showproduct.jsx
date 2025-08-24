import React from "react";
import "./Showproduct.css";

const Showproduct = ({ item }) => {
  return (
    <>
      <div className="card_1">
        <img src={item.image} alt="" />

        <div className="card_1text">
            <span>{item.title}</span>
        </div>
      </div>
    </>
  );
};

export default Showproduct;
