// App.jsx
import React from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Home from "./Page/Home";
import Product from "../src/Page/Product.jsx";
import Checkout from "./Page/Checkout.jsx";
import AboutUS from "./Page/AboutUS";
import NestCart from "./Page/NestCart";
import ProductDetail from "./Components/ProductDetail";
import Login from "./Page/Login";
import Register from "./Page/Register";
import { CartProvider } from "./Context/CartContext.jsx";
import { AlertProvider } from "./Context/AlertContext.jsx";
import { AuthProvider } from "./Context/AuthContext.jsx";
import Navbar from "./Components/Navbar";

const AppContent = () => {
  const location = useLocation();
  const hideNavbar = location.pathname === "/cart" ||
    location.pathname === "/checkout" ||
    location.pathname === "/login" ||
    location.pathname === "/aboutus" ||
    location.pathname === "/register";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/aboutus" element={<AboutUS />} />
        <Route path="/cart" element={<NestCart />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <AlertProvider>
        <CartProvider>
          {/* Add basename here */}
          <BrowserRouter basename="/Project-Sell">
            <AppContent />
          </BrowserRouter>
        </CartProvider>
      </AlertProvider>
    </AuthProvider>
  );
};

export default App;