import React from "react";

const ImagenCentrada = ({ src, alt }) => (
  <div className="container-fluid text-center my-4">
    <img src={src} alt={alt} className="img-fluid" style={{ height: "150px", width: "auto" }} />
  </div>
);

export default ImagenCentrada;
