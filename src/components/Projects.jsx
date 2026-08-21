const Projects = () => {
  const projects = [
    {
      category: "Estudio de uñas",
      title: "Luna Nails Studio",
      description:
        "Página web moderna para un estudio de uñas, diseñada para mostrar servicios, trabajos realizados y facilitar las reservas.",
      tags: ["Responsive", "WhatsApp", "Galería"],
    },
    {
      category: "Barbería",
      title: "Urban Barber",
      description:
        "Sitio web profesional para una barbería con servicios, precios, horarios, ubicación y contacto directo.",
      tags: ["Responsive", "Servicios", "Google Maps"],
    },
    {
      category: "Gastronomía",
      title: "Burger House",
      description:
        "Página web para un restaurante con menú digital, promociones, información del local y contacto.",
      tags: ["Responsive", "Menú", "Contacto"],
    },
  ];

  return (
    <section className="projects" id="proyectos">
      <div className="container">

        <div className="section-heading projects-heading">
          <span className="section-label">Proyectos</span>

          <h2>
            Algunos proyectos
            <span> que podemos crear.</span>
          </h2>

          <p>
            Diseños pensados para que cada negocio tenga una presencia
            profesional, clara y atractiva en Internet.
          </p>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>

              <div className={`project-image project-image-${index + 1}`}>
                <div className="project-browser">

                  <div className="browser-header">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                  <div className="browser-content">
                    <span className="browser-line large"></span>
                    <span className="browser-line"></span>
                    <span className="browser-line short"></span>

                    <div className="browser-boxes">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>

                </div>
              </div>

              <div className="project-content">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <button className="project-link">
                  Ver proyecto <span>→</span>
                </button>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;