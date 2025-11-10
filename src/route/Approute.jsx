import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from '../pages/home';
import Profile from '../pages/profile';
import Register from '../pages/registerform';
import Login from '../pages/login';
import Product from '../pages/product'; 
import About from '../pages/about';
import Contact from '../pages/contact';
import EditProfile from '../pages/editprofile';
import ProductDetail from "../pages/ProductDetail";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Product />} /> 
      <Route path="/profile" element={<Profile />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} /> 
      <Route path="/edit-profile" element={<EditProfile />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}

export default AppRoutes;
