import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Carte from "./carte";
import Cart from "./cart";
import Admin from "./admin";
import AdminLayout from "./admin";
import Pizzas from "./Pizzas";
import Orders from "./Orders";
import Login from "./login";
import Navbar from "./Navbar";
import Register from "./Register";





function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (pizza) => {
    setCart((prev) => [...prev, pizza]);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<Admin />} />
        <Route path="/admin/pizzas" element={<Pizzas />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/login" element={<Login />} />

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* USER MENU */}
        <Route path="/menu" element={<Carte addToCart={addToCart} cart={cart} />} />

        {/* CART */}
        <Route path="/cart" element={<Cart cart={cart} />} />

        {/* ADMIN  */}
        <Route path="/admin" element={<Admin />} />

          <Route path="/register" element={<Register />} /> 

      </Routes>
    </BrowserRouter>
  );
}

export default App;