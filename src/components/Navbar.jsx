const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container navbar-content">

        <a href="#inicio" className="logo">
          <span className="logo-mark">MC</span>
          <span className="logo-text">
            Web <span>Studio</span>
          </span>
        </a>

        <nav className="nav-links">
          <a href="#servicios">Servicios</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#contacto">Contacto</a>
        </nav>

        <a href="#contacto" className="nav-button">
          Hablemos
        </a>

      </div>
    </header>
  );
};

export default Navbar;