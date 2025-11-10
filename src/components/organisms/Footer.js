import React from 'react';
import Icon from '../atoms/Icon';

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-5 pb-3">
      <div className="container">
        <div className="row">
          <div className="col-md-6 mb-4">
          <ul className="list-unstyled">
  <li><button className="btn btn-link text-white p-0" onClick={() => console.log('FAQ clicked')}>Preguntas frecuentes</button></li>
  <li><button className="btn btn-link text-white p-0" onClick={() => console.log('T&C clicked')}>Términos y condiciones</button></li>
  <li><button className="btn btn-link text-white p-0" onClick={() => console.log('Privacy clicked')}>Política de privacidad</button></li>
  <li><button className="btn btn-link text-white p-0" onClick={() => console.log('Contact clicked')}>Contáctanos</button></li>
</ul>

          </div>
        </div>
        <hr className="bg-light my-4" />
        <div className="row">
          <div className="col-md-6 mb-3">
            <h5>Social</h5>
            <div className="d-flex">
              <Icon icon="instagram" />
              <Icon icon="facebook" />
              <Icon icon="youtube" />
              <Icon icon="linkedin" />
            </div>
          </div>
          <div className="col-md-6 text-md-end mb-3">
            <p className="text-white mb-0">TM & © 2025 Hot Burguer Corporation</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
