const About = () => {
  const strengths = [
    {
      icon: "01",
      title: "Desarrollo moderno",
      description:
        "Utilizo tecnologías actuales para crear páginas rápidas, funcionales y fáciles de mantener.",
    },
    {
      icon: "02",
      title: "Diseño responsive",
      description:
        "Cada página está pensada para funcionar correctamente en celulares, tablets y computadoras.",
    },
    {
      icon: "03",
      title: "Atención personalizada",
      description:
        "Trabajo de forma cercana con cada cliente para entender sus necesidades y objetivos.",
    },
  ];

  return (
    <section className="about" id="sobre-mi">
      <div className="container">

        <div className="about-grid">

          {/* Texto principal */}

          <div className="about-text">

            <span className="section-label">
              Sobre mí
            </span>

            <h2>
              Detrás de
              <span> MC Web Studio</span>
            </h2>

            <p>
              Soy Matias, desarrollador web con formación en el área y
              apasionado por crear soluciones digitales.
            </p>

            <p>
              Mi objetivo es ayudar a emprendimientos y pequeños negocios
              a tener una presencia profesional en Internet mediante páginas
              modernas, rápidas y adaptadas a cualquier dispositivo.
            </p>

            <a href="#contacto" className="about-button">
              Hablemos <span>→</span>
            </a>

          </div>


          {/* Tarjeta visual */}

          <div className="about-card">

            <div className="about-card-header">
              <span className="about-card-dot"></span>

              <span>
                mc-web-studio
              </span>
            </div>

            <div className="about-card-body">

              <div className="about-avatar">
                MC
              </div>

              <h3>
                Matias
              </h3>

              <p>
                Web Developer
              </p>

              <div className="about-line"></div>

              <span className="about-status">
                Disponible para nuevos proyectos
              </span>

            </div>

          </div>

        </div>


        {/* Fortalezas */}

        <div className="strengths-grid">

          {strengths.map((strength) => (
            <article
              className="strength-card"
              key={strength.icon}
            >

              <span className="strength-number">
                {strength.icon}
              </span>

              <h3>
                {strength.title}
              </h3>

              <p>
                {strength.description}
              </p>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default About;