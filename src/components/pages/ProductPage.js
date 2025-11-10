import React from "react";
import { useProducts } from "../../context/ProductContext";
import ProductSection from "../organisms/ProductosSection";
import MainTemplate from "../templates/MainTemplate";


const ProductPage = () => {
  const { products } = useProducts();

  return (
    <MainTemplate>
    <div className="container mt-4">
      <h1>Productos</h1>
      <ProductSection products={products} theme=""/>
    </div>
 
    </MainTemplate>
  );
};

export default ProductPage;
