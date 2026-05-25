import MainLayout from "../layouts/MainLayout";
import "../styles/home.css";
import { Link } from "react-router-dom";
import { useState } from "react";

function Home() {
  const [mensaje, setMensaje] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();

    setMensaje(true);
  };
  return (
    <MainLayout>

      <section className="about-section">

        <div className="container text-center">

          <h2>
            Quiénes Somos
          </h2>

          <p>
            Te Apoyamos SAS es una firma de abogados conformada
            por profesionales comprometidos en brindar asesoría
            legal integral, confiable y oportuna.

            Nuestra trayectoria, alianzas estratégicas y experiencia
            en diversas áreas del derecho nos permiten acompañar
            a empresas y personas en la toma de decisiones seguras,
            siempre bajo un marco legal sólido.
          </p>

        </div>

      </section>

      <section className="hero">

        <div className="overlay"></div>

        <div className="hero-content">

          <h1>
            Asesoría Legal y Apoyo Profesional
          </h1>

          <p>
            Comprometidos con la excelencia,
            la ética y la justicia.
          </p>

          <form className="hero-form"
          onSubmit={handleSubmit}
          >

            <h3>¿Necesitas asesoría?</h3>

            <input
              type="text"
              placeholder="Tu nombre"
            />

            <input
              type="email"
              placeholder="Correo"
            />

            <input
              type="tel"
              placeholder="Teléfono"
            />

            <button>
              Enviar
            </button>
            {
              mensaje && (
                <div className="mensaje-exito">

                  ✅ Gracias por contactarnos.
                  En breve nos comunicaremos contigo.

                </div>
              )
            }

          </form>

        </div>

      </section>

      

      {/* SERVICIOS */}

      <section className="services-section">

        <div className="container text-center">

          <h2>
            Servicios Destacados
          </h2>

          <div className="services-grid">

            <div className="service-card">

              <h4>
                Asesoría Legal Empresarial
              </h4>

              <p>
                Soluciones legales adaptadas al entorno
                empresarial moderno.
              </p>

            </div>

            <div className="service-card">

              <h4>
                Derecho Laboral
              </h4>

              <p>
                Defendemos los derechos de empresas
                y empleados con compromiso.
              </p>

            </div>

            <div className="service-card">

              <h4>
                Derecho Civil
              </h4>

              <p>
                Atendemos conflictos entre particulares
                de forma ética y eficiente.
              </p>

            </div>

          </div>

          <Link
            to="/servicios"
            className="services-button"
          >
            Ver todos los servicios
          </Link>
        </div>

      </section>

    </MainLayout>
  );
}

export default Home;