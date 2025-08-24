import React from 'react'
import "./Herosection.css"
import { FaArrowRotateRight, FaArrowRotateLeft } from "react-icons/fa6";



const Herosection = () => {
  return (
    <>
      <div className="hero_contanner">
        <section className="hero_wrap">
            <div className="hero_Text">
                <div className="">
                <h2>The Bulgari Octo Maserati</h2>
                <div className="">$789.44</div>
                </div>
                <article className='howtobuy'>
                    <div className="add_cart">Add to Cart</div>
                    <button className='buy_hero'>Just*Get</button>
                </article>
            </div>
            <div className="hero_img">
                <div className="arrow_control"><FaArrowRotateLeft /></div>
                <div className="img_container">
                    
                </div>
                <div className="arrow_control"><FaArrowRotateRight /></div>
            </div>
        </section>
      </div>
    </>
  )
}

export default Herosection
