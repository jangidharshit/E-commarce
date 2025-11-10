import React from "react";
import "../style/home.css";
import Product from "./product"; 
import About from "./about";
import Footer from "../component/footer";
import Categories from "./Categories";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div className="aashi-hero">
        <div className="aashi-hero-content">
          
          <h2>Discover the Best Fashion Collection</h2>
          
          <p>The High-Quality Collection</p>
          <div className="buttons">
            <Link to="/products">
              <button className="btn primary">Shop Now</button>
            </Link>
            <button className="btn secondary" onClick={() => {
  document.getElementById("categories-section").scrollIntoView({ behavior: "smooth" });
}}>
  Explore
</button>
          </div>
        </div>
      </div>

     
      <Product limit={8} />

      <Categories />
      <About />
      <Footer />
    </>
  );
}

export default Home;
