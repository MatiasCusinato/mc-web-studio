const Services = () => {
  const services = [
    {
      number: "01",
      title: "Landing Pages",
      description:
        "Páginas modernas y rápidas para presentar tu negocio, producto o servicio de forma profesional.",
      features: [
        "Diseño responsive",
        "Botón de WhatsApp",
        "Enlaces a redes sociales",
      ],
    },
    {
      number: "02",
      title: "Páginas para negocios",
      description:
        "Sitios web completos para que tus clientes conozcan tus servicios, ubicación, horarios y formas de contacto.",
      features: [
        "Secciones personalizadas",
        "Galería de imágenes",
        "Google Maps",
      ],
    },
    {
      number: "03",
      title: "Mantenimiento Web",
      description:
        "Mantenemos tu página actualizada para que puedas realizar cambios sin preocuparte por la parte técnica.",
      features: [
        "Actualización de contenido",
        "Cambios de imágenes y textos",
        "Soporte y mejoras",
      ],
    },
  ];

  return (
    <section className="services" id="servicios">
      <div className="container">

        <div className="section-heading">
          <span className="section-label">Servicios</span>

          <h2>
            Soluciones web para hacer
            <span> crecer tu negocio.</span>
          </h2>

          <p>
            Creamos experiencias digitales pensadas para que tu negocio
            tenga una presencia profesional en Internet.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>

              <span className="service-number">
                {service.number}
              </span>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <ul>
                {service.features.map((feature) => (
                  <li key={feature}>
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;