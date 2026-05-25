import MainLayout from "../layouts/MainLayout";
import "../styles/servicios.css";

function Servicios() {
  return (
    <MainLayout>
        
      <section className="services-hero">

        <div className="services-overlay"></div>

        <div className="services-hero-content">

          <h1>
            Nuestros Servicios
          </h1>

          <p>
            Soluciones jurídicas integrales para
            empresas y personas.
          </p>

        </div>

      </section>

      {/* LISTA SERVICIOS */}

      <section className="services-list">

        <div className="container">

          <h2>
            Áreas de Especialización
          </h2>

          <div className="services-grid">

            <div className="service-card">
              <h3>Derecho Empresarial</h3>

              <p>
                Asesoramos empresas en constitución,
                contratos y cumplimiento legal.
              </p>
            </div>

            <div className="service-card">
              <h3>Derecho Laboral</h3>

              <p>
                Asistencia en relaciones laborales,
                despidos y cumplimiento normativo.
              </p>
            </div>

            <div className="service-card">
              <h3>Derecho Civil</h3>

              <p>
                Conflictos entre particulares,
                herencias y propiedad privada.
              </p>
            </div>

            <div className="service-card">
              <h3>Derecho Familiar</h3>

              <p>
                Divorcios, custodia, adopciones
                y conciliaciones familiares.
              </p>
            </div>

            <div className="service-card">
              <h3>Derecho Penal</h3>

              <p>
                Defensa jurídica profesional
                con ética y compromiso.
              </p>
            </div>

            <div className="service-card">
              <h3>Consultoría Legal</h3>

              <p>
                Apoyo integral a personas y
                organizaciones.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* FORMULARIO */}

      <section className="request-section">

        <div className="request-container">

          <h2>
            Solicitar un Servicio
          </h2>

          <form className="request-form">

            <input
              type="text"
              placeholder="Nombre completo"
            />

            <input
              type="email"
              placeholder="Correo electrónico"
            />

            <input
              type="tel"
              placeholder="Teléfono"
            />

            <select>

              <option>
                Seleccione un servicio
              </option>

              <option>
                Asesoría Legal Empresarial
              </option>

              <option>
                Derecho Laboral
              </option>

              <option>
                Derecho Civil
              </option>

              <option>
                Derecho Penal
              </option>

            </select>

            <textarea
              rows="5"
              placeholder="Escribe tu mensaje..."
            ></textarea>

            <button>
              Enviar Solicitud
            </button>

          </form>

        </div>

      </section>

    </MainLayout>
  );
}

export default Servicios;