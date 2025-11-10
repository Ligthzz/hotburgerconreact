import React from "react";
import ImagenCentrada from "../atoms/ImagenCentrada";
import BlogForm from "../molecules/BlogForm";

const BlogSection = () => (
  <section className="container my-5">
    <h2 className="text-center mb-2">NOTICIAS IMPORTANTES</h2>
    <div className="title-underline mb-5"></div>

    <ImagenCentrada src="https://www.prontocopec.cl/wp-content/uploads/2023/03/doble-cheddar-1.png" alt="Hamburguesa con queso" />

    <BlogForm
      titulo="Premio-burguer 2019 #1"
      descripcion="En el año 2019, fuimos reconocidos como la mejor hamburguesería de la ciudad, gracias a nuestro compromiso con la calidad y el sabor auténtico.
Te invito a descubrir por qué somos la elección favorita de los amantes de las hamburguesas."
      imagen="https://carnica.cdecomunicacion.es/wp-content/uploads/2023/07/la-muralla-premio-mejor-hamburguesa-de-espana-2023.jpg"
      link="/blog1"
    />

    <ImagenCentrada src="https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$Hamburguesa%20con%20Queso.png/200/200/original?country=cl" alt="Hamburguesa con queso" />

    <BlogForm
      titulo="Sobre nuestro local #2"
      descripcion="Nuestro local, ubicado en el corazón de la ciudad, combina un ambiente acogedor con un diseño moderno. Pero sabias que antes era una antigua estación de tren? Ven y disfruta de una experiencia única mientras saboreas nuestras deliciosas hamburguesas."
      imagen="https://www.memoriachilena.gob.cl/602/articles-70314_thumbnail.jpg"
      link="/blog2"
      invertido
    />
  </section>
);

export default BlogSection;
