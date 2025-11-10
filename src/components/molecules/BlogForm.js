import React from "react";
import Button from "../atoms/Button";


const BlogForm = ({ titulo, descripcion, imagen, link, invertido }) => (
  <div className={`row align-items-center p-4 mb-4 ${invertido ? "flex-row-reverse" : ""}`} id="noticia">
    <div className="col-md-6">
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <Button text="Ver caso" link={link} />
    </div>
    <div className="col-md-6">
      <img
        src={imagen}
        alt={titulo}
        className="img-fluid rounded shadow"
        style={{ height: "250px", objectFit: "cover", width: "100%" }}
      />
    </div>
  </div>
);

export default BlogForm;
