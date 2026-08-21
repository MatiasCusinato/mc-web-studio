const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-top">

          {/* Logo */}

          <div className="footer-brand">

            <a href="#inicio" className="logo">
              <span className="logo-mark">MC</span>

              <span className="logo-text">
                Web <span>Studio</span>
              </span>
            </a>

            <p>
              Tu negocio, también en la web.
            </p>

          </div>


          {/* Navegación */}

          <div className="footer-navigation">

            <span className="footer-title">
              Navegación
            </span>

            <a href="#servicios">
              Servicios
            </a>

            <a href="#proyectos">
              Proyectos
            </a>

            <a href="#sobre-mi">
              Sobre mí
            </a>

            <a href="#contacto">
              Contacto
            </a>

          </div>


          {/* Contacto */}

          <div className="footer-contact">

            <span className="footer-title">
              Contacto
            </span>

            <a href="#contacto">
              Hablemos sobre tu proyecto →
            </a>

          </div>

        </div>


        {/* Bottom */}

        <div className="footer-bottom">

          <p>
            © {currentYear} MC Web Studio. Todos los derechos reservados.
          </p>

          <span>
            Diseñado y desarrollado por Matias.
          </span>

        </div>

      </div>
    </footer>
  );
};

export default Footer;