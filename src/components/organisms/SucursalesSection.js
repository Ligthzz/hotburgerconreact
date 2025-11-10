import React from "react";
import sucursalesData from "../data/Sucursales";

const SucursalesSection = () => {
  return (
    <section id="sucursales" className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Nuestras Sucursales</h2>
        <div className="row justify-content-center">
          {sucursalesData.map((sucursal) => (
            <div key={sucursal.id} className="col-md-4 mb-4">
              <div className="card shadow-sm border-0 h-100">
                <img
                  src={sucursal.imagen}
                  alt={sucursal.nombre}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="card-title fw-bold">{sucursal.nombre}</h5>
                  <p className="card-text">{sucursal.direccion}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SucursalesSection;
