import React, { createContext, useContext, useState, useEffect } from "react";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "Hamburguesa Clásica",
            price: 5000,
            image:
              "https://www.repan.co/wp-content/uploads/2018/03/Hamburguesa-clasica.jpg",
          },
          {
            id: 2,
            title: "Hamburguesa Especial",
            price: 7000,
            image:
              "https://www.elespectador.com/resizer/v2/B6HYU3ADEJBD7MHB7ZNY5VK5NA.jpg?auth=f50d8602735dd35400e59fccb346118270a35487c74b4360e2090d4369bcf4c6&width=920&height=613&smart=true&quality=60",
          },
          {
            id: 3,
            title: "Hamburguesa Vegana",
            price: 6000,
            image:
              "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgqzW9zH--b2bto_zylztSEqlwr8dAydVtVw&s",
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  // Agregar producto
  const addProduct = (product) => {
    const newProduct = { ...product, id: Date.now() };
    setProducts((prev) => [...prev, newProduct]);
  };

  // Editar producto
  const editProduct = (id, updatedData) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedData } : p))
    );
  };

  // Eliminar producto
  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <ProductContext.Provider
      value={{ products, addProduct, editProduct, deleteProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
};


export const useProducts = () => useContext(ProductContext);
