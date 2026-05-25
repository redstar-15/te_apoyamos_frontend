import MainLayout from "../layouts/MainLayout";

import "../styles/profesionales.css";

import carlosImg from "../assets/abogado2.jpg";

import lauraImg from "../assets/abogado1.jpg";

import valentinaImg from "../assets/abogado3.jpg";

function Profesionales() {

  const abogados = [

    {
      nombre: "Carlos Ramírez",
      especialidad: "Derecho Laboral",
      experiencia: "8 años de experiencia",
      imagen: carlosImg
    },

    {
      nombre: "Laura Gómez",
      especialidad: "Derecho Civil",
      experiencia: "6 años de experiencia",
      imagen: lauraImg
    },

    {
      nombre: "Valentina Ruiz",
      especialidad: "Derecho Empresarial",
      experiencia: "7 años de experiencia",
      imagen: valentinaImg
    }

  ];

  return (
    <MainLayout>

      {/* HERO */}

      <section className="profesionales-hero">

        <div className="overlay"></div>

        <div className="hero-content">

          <h1>
            Nuestro Equipo Profesional
          </h1>

          <p>
            Conoce a nuestros abogados y especialistas
            comprometidos con la excelencia jurídica.
          </p>

        </div>

      </section>

      {/* TARJETAS */}

      <section className="profesionales-section">

        <div className="container">

          <h2>
            Profesionales Destacados
          </h2>

          <div className="profesionales-grid">

            {
              abogados.map((abogado, index) => (

                <div
                  className="profesional-card"
                  key={index}
                >

                  <img
                    src={abogado.imagen}
                    alt={abogado.nombre}
                  />

                  <h3>
                    {abogado.nombre}
                  </h3>

                  <h4>
                    {abogado.especialidad}
                  </h4>

                  <p>
                    {abogado.experiencia}
                  </p>

                  <button>
                    Ver Perfil
                  </button>

                </div>
              ))
            }

          </div>

        </div>

      </section>

    </MainLayout>
  );
}

export default Profesionales;