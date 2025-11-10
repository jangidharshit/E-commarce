import React from "react";
import { useParams } from "react-router-dom";
import productData from "../data/products.json";
import { useCart } from "../context/CartContext"; 
import "../style/productDetail.css";

function ProductDetail() {
  const { id } = useParams();
  const product = productData.find((item) => item.id === parseInt(id));
  const { addToCart } = useCart();

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  const handleBuyNow = () => {
    addToCart(product);
    alert("Product added to cart ✅");
  };

  return (
    <div className="product-detail-container">
      <div className="product-detail-image">
        <img
          src={require(`../assets/${product.image}`)}
          alt={product.title}
        />
      </div>
      <div className="product-detail-content">
        <h2>{product.title}</h2>
        <p className="subtitle">{product.subtitle}</p>
        <p className="price">{product.price}</p>
        <button className="buy-button" onClick={handleBuyNow}>
          Buy Now
        </button>
      
      </div>
    </div>
  );
}

export default ProductDetail;
