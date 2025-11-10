import React, { useState } from "react";
import product from "../data/products.json";
import { Link } from "react-router-dom";

import "../style/product.css";
import { useCart } from "../context/CartContext";

function Product({ limit }) {
  const { addToCart } = useCart();
  const [zoomImage, setZoomImage] = useState(null);

  const displayedProducts = limit ? product.slice(0, limit) : product;

  return (
    <>
      <h2 className="section-title">Our Collection</h2>
      <div className="product-list">
        {displayedProducts.map((item) => {
          const image = require(`../assets/${item.image}`);
          return (
            <div className="product-card" key={item.id}>
              <img
                src={image}
                alt={item.title}
                className="zoomable-img"
                onClick={() => setZoomImage(image)}
              />
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
              <p className="price">₹{item.price}</p>
              <button className="btn view-btn" onClick={() => addToCart(item)}>
                Add to Cart
              </button>
              <Link to={`/product/${item.id}`}>
                <button className="view-product-btn">View Product</button>
              </Link>
            </div>
          );
        })}
      </div>


      {zoomImage && (
        <div className="zoom-modal" onClick={() => setZoomImage(null)}>
          <img src={zoomImage} alt="Zoomed" className="zoom-modal-img" />
        </div>
      )}
    </>
  );
}

export default Product;
