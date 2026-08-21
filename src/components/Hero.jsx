const Hero = () => {
  return (
    <section className="hero" id="inicio">

      <div className="container hero-content">

        <div className="hero-text">

          <span className="hero-badge">
            Desarrollo web para negocios
          </span>

          <h1>
            Tu negocio,
            <span> también en la web.</span>
          </h1>

          <p>
            Creamos páginas web modernas, rápidas y adaptadas a celulares
            para emprendimientos y pequeños negocios.
          </p>

          <div className="hero-buttons">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos
            </a>

            <a href="#contacto" className="btn btn-secondary">
              Hablemos
            </a>
          </div>

        </div>

        <div className="hero-visual">

          <div className="code-card">

            <div className="code-header">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="code-content">
              <p>
                <span>&lt;</span>website<span>&gt;</span>
              </p>

              <p className="indent">
                <span>&lt;</span>business<span>&gt;</span>
              </p>

              <p className="indent-2">
                Tu negocio
              </p>

              <p className="indent">
                <span>&lt;/</span>business<span>&gt;</span>
              </p>

              <p>
                <span>&lt;/</span>website<span>&gt;</span>
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;