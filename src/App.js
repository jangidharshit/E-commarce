

import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import './App.css';

import AppRoutes from './route/Approute';
import Nav from './component/navbaar';
import Cart from './component/cart';


import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="App">
          <Nav />
          <Cart />
         <AppRoutes />
        
        
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
