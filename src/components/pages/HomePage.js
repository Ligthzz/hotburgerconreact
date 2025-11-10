import React from "react";
import MainTemplate from "../templates/MainTemplate";
import Hero from "../organisms/Hero";
import SucursalesSection from "../organisms/SucursalesSection";
import sucursalesData from "../data/Sucursales";
import ProductSection from "../organisms/ProductosSection";
import { useProducts } from "../../context/ProductContext";


const HomePage = () => {
  const { products } = useProducts(); 

  return (
    <MainTemplate>
      <Hero />
      <ProductSection products={products} theme='dark' />
      
      <SucursalesSection sucursales={sucursalesData} />

    </MainTemplate>
  );
};

export default HomePage;
