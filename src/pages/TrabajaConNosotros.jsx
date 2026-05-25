import { useState } from "react";

import MainLayout from "../layouts/MainLayout";

import "../styles/trabaja.css";

function TrabajaConNosotros() {

  const [mensaje, setMensaje] = useState(false);

  const handleSubmit = (e) => {

    e.preventDefault();

    setMensaje(true);
  };

  return (
    <MainLayout>

      {/* HERO */}

      <section className="trabaja-hero">

        <div className="trabaja-overlay"></div>

        <div className="trabaja-content">

          <h1>
            Trabaja con Nosotros
          </h1>

          <p>
            Únete a un equipo comprometido con
            la excelencia jurídica y profesional.
          </p>

        </div>

      </section>

      {/* FORMULARIO */}

      <section className="trabaja-section">

        <div className="trabaja-container">

          <h2>
            Envía tu Hoja de Vida
          </h2>

          <form
            className="trabaja-form"
            onSubmit={handleSubmit}
          >

            <input
              type="text"
              placeholder="Nombre completo"
              required
            />

            <input
              type="email"
              placeholder="Correo electrónico"
              required
            />

            <input
              type="tel"
              placeholder="Número telefónico"
              required
            />

            <select required>

              <option value="">
                Área profesional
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

              <option>
                Derecho Empresarial
              </option>

              <option>
                Consultoría Jurídica
              </option>

            </select>

            <textarea
              rows="5"
              placeholder="Cuéntanos sobre tu experiencia"
            ></textarea>

            <div className="file-input">

              <label>
                Adjuntar hoja de vida
              </label>

              <input type="file" />

            </div>

            <button>
              Enviar Postulación
            </button>

            {
              mensaje && (
                <div className="mensaje-postulacion">

                  ✅ Gracias por postularte.
                  Revisaremos tu información
                  y nos comunicaremos contigo.

                </div>
              )
            }

          </form>

        </div>

      </section>

    </MainLayout>
  );
}

export default TrabajaConNosotros;