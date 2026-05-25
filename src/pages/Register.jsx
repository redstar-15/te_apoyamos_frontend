import { useState } from "react";

import MainLayout from "../layouts/MainLayout";

import "../styles/auth.css";

import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [mensaje, setMensaje] = useState(false);

  const handleSubmit = (e) => {

    e.preventDefault();

    setMensaje(true);

    setTimeout(() => {

        navigate("/");

     }, 1500);

  };

  return (
    <MainLayout>

      <section className="auth-section">

        <div className="auth-container">

          <h1>
            Registrarse
          </h1>

          <form
            className="auth-form"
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
              type="password"
              placeholder="Contraseña"
              required
            />

            <input
              type="password"
              placeholder="Confirmar contraseña"
              required
            />

            <button>
              Crear Cuenta
            </button>

            {
              mensaje && (
                <div className="auth-message">

                  ✅ Registro realizado correctamente.

                </div>
              )
            }

          </form>

        </div>

      </section>

    </MainLayout>
  );
}

export default Register;