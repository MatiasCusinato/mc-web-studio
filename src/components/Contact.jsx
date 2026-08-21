import { useState } from "react";

const Contact = () => {
  const [service, setService] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const message = `Hola Matias! Vi MC Web Studio y estoy interesado/a en ${service || "una página web"}. Me gustaría recibir más información.`;

    const whatsappUrl = `https://wa.me/543446355446?text=${encodeURIComponent(
        message
    )}`;

    window.open(whatsappUrl, "_blank");
  };

  return (
    <section className="contact" id="contacto">
      <div className="container">

        <div className="contact-heading">
          <span className="section-label">
            Contacto
          </span>

          <h2>
            ¿Tenés un proyecto
            <span> en mente?</span>
          </h2>

          <p>
            Contame qué necesitás y vemos juntos cómo podemos llevar
            tu negocio a Internet.
          </p>
        </div>


        <div className="contact-grid">

          {/* Información */}

          <div className="contact-info">

            <div className="contact-item">
              <span className="contact-icon">
                W
              </span>

              <div>
                <span className="contact-item-label">
                  WhatsApp
                </span>

                <p>
                  Hablemos directamente
                </p>
              </div>
            </div>


            <div className="contact-item">
              <span className="contact-icon">
                @
              </span>

              <div>
                <span className="contact-item-label">
                  Email
                </span>

                <p>
                  matimcusi@gmail.com
                </p>
              </div>
            </div>


            <div className="contact-item">
              <span className="contact-icon">
                →
              </span>

              <div>
                <span className="contact-item-label">
                  Respuesta
                </span>

                <p>
                  Consultá sin compromiso
                </p>
              </div>
            </div>

          </div>


          {/* Formulario */}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <div className="form-group">

              <label htmlFor="name">
                Nombre
              </label>

              <input
                type="text"
                id="name"
                placeholder="Tu nombre"
                required
              />

            </div>


            <div className="form-group">

              <label htmlFor="service">
                ¿Qué necesitás?
              </label>

              <select
                id="service"
                value={service}
                onChange={(event) =>
                  setService(event.target.value)
                }
                required
              >
                <option value="">
                  Seleccioná una opción
                </option>

                <option value="una Landing Page">
                  Landing Page
                </option>

                <option value="una página para mi negocio">
                  Página para mi negocio
                </option>

                <option value="mantenimiento web">
                  Mantenimiento Web
                </option>

                <option value="otro proyecto">
                  Otro proyecto
                </option>
              </select>

            </div>


            <div className="form-group">

              <label htmlFor="message">
                Contame un poco más
              </label>

              <textarea
                id="message"
                rows="5"
                placeholder="Contame qué tipo de página necesitás..."
              ></textarea>

            </div>


            <button
              type="submit"
              className="contact-button"
            >
              Enviar consulta
              <span>→</span>
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;