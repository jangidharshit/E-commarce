import React, { useState, useEffect } from "react";
import "../style/navbaar.css";
import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [showProfile, setShowProfile] = useState(false);

  const { toggleCart, cartItems } = useCart();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
    setSearchText("");
  };

  const toggleProfile = () => {
    setShowProfile(!showProfile);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".profile-container")) {
        setShowProfile(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <nav className="navbar">
      <div className="hamburger" onClick={toggleMenu}>
        <i className="fas fa-bars"></i>
      </div>

      <div className="logo">
        FASHION
      </div>

      <div className="nav-icons">
        <i className="fas fa-search" onClick={toggleSearch}></i>

        <div className="profile-container">
          <i className="fas fa-user" onClick={toggleProfile}></i>

          {showProfile && (
            <div className="profile-dropdown">
              <Link to="/profile" onClick={toggleProfile}>My Profile</Link>
              <Link to="/login" onClick={toggleProfile}>Login</Link>
              <Link to="/register" onClick={toggleProfile}>Register</Link>
            </div>
          )}

        </div>

        <i className="fas fa-shopping-cart" onClick={toggleCart}></i>
        {cartItems.length > 0 && (
          <span className="cart-badge">{cartItems.length}</span>
        )}
      </div>

      {showSearch && (
  <div className="search-bar">
    <input
      type="text"
      placeholder="Search here..."
      value={searchText}
      onChange={(e) => setSearchText(e.target.value)}
    />
    <button
      onClick={() => {
        alert(`Searching for: ${searchText}`);
        setShowSearch(false); 
      }}
    >
      Go
    </button>
  </div>
)}


      {isOpen && (
        <ul className="mobile-menu">
          <li>
            <Link to="/" onClick={toggleMenu}>Home</Link>
          </li>
          <li>
            <Link to="/products" onClick={toggleMenu}>Products</Link>
          </li>
          <li>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          </li>
          <li>
            <Link to="/contact" onClick={toggleMenu}>Contact</Link>
          </li>
        </ul>
      )}

    </nav>
  );
}

export default Nav;
