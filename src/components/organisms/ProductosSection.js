import React, { useState } from "react";
import ProductCard from "../molecules/ProductCard";

const ProductSection = ({ products, theme = "dark" }) => {
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  const categories = ["Todas", ...new Set(products.map((p) => p.category))];

  const filteredProducts =
    selectedCategory === "Todas"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div
      className="py-5"
      style={{
        backgroundColor: theme === "dark" ? "#000" : "#fff", // fondo negro puro
        color: theme === "dark" ? "#fff" : "#fafafaff",           // texto blanco
      }}
    >
      <div className="container">
        
        <div className="mb-4 text-center">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn me-2 mb-2 ${
                selectedCategory === cat
                  ? theme === "dark"
                    ? "btn-light"
                    : "btn-dark"
                  : "btn-outline-secondary"
              }`}
               style={{ background: "linear-gradient(135deg, #000000ff, #c47207ff, #080808ff)" }}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

      
        <div className="d-flex flex-wrap justify-content-center">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                image={product.image}
                theme={theme}
              />
            ))
          ) : (
            <p className="text-center">No hay productos en esta categoría.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductSection;
