
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Checkout from "./components/Checkout";
import OrderTracking from "./pages/OrderTracking";

function AppContent() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <Routes>
        {/* Customer Routes */}
        <Route path="/" element={<Home />} />

        <Route path="/menu/:brandId" element={<Menu />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/checkout" element={<Checkout />} />
        <Route path="/track-order" element={<OrderTracking />} />

        {/* Invalid Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}


function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}

export default App;
