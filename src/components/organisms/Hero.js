import React from "react";
import Button from "../atoms/Button";

const Hero = () => {
  return (
    <section id="hero" className="d-flex align-items-center text-white py-5">
      <div className="container">
        <div className="row align-items-center">
         
          <div className="col-lg-6 mb-4 mb-lg-0 text-black">
            <h1 className="fw-bold display-5 mb-3">
              Hamburguesas a la palma de tu mano
            </h1>
            <p className="lead mb-4">
              Somos un local de comida especializada en{" "}
              <strong>carnes asadas a la parrilla</strong>. Con esfuerzo y
              dedicación hemos alcanzado increíbles objetivos.
              <br />
              <span className="fw-bold text-black">
                ¡Acompáñanos a descubrir nuestros productos!
              </span>
            </p>
            <Button
              text="Ver productos "
              onClick={() => (window.location.href = "productos")}
              className="btn btn-dark text-white btn-lg fw-bold black"
              style={{ backgroundColor: "dark", color: "dark" }}
            />
          </div>

          
          <div className="col-lg-6 text-center">
            <img
              src="https://s2.abcstatics.com/abc/sevilla/media/gurme/2023/08/31/s/smash-burger.jpg-k0vC--1248x698@abc.jpg"
              alt="Hamburguesa deliciosa"
              className="img-fluid rounded-4 shadow-lg hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
