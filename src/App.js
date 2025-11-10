import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { UserProvider } from "./context/UserContext";
import HomePage from "./components/pages/HomePage";
import ProductPage from "./components/pages/ProductPage";
import CarritoPage from "./components/pages/CarritoPage";
import LoginPage from "./components/pages/LoginPage";
import RegisterPage from "./components/pages/RegistarPage"; 
import NosotrosPage from "./components/pages/NosotrosPage";
import BlogPage from "./components/pages/BlogPage";
import ContactoPage from "./components/pages/ContactoPage";
import PedidoPage from "./components/pages/PedidoPage";
import AdminPage from "./components/pages/AdminPage";
import { ProductProvider } from "./context/ProductContext";
import "./App.css";


import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <ProductProvider>
       <UserProvider>
      <CartProvider>
      <div>
          <div style={{ display: "none" }}>Learn React;</div>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/productos" element={<ProductPage />} />
            <Route path="/carrito" element={<CarritoPage />} />
            <Route path="/nosotros" element={<NosotrosPage />} />
            <Route path="/blogs" element={<BlogPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/contacto" element={<ContactoPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/pedido-detalle" element={<PedidoPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </Router>
        </div>
        </CartProvider>
    </UserProvider>
            </ProductProvider>
             
  );
}

export default App;
