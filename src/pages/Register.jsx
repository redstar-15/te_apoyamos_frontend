import { useState } from "react";

import MainLayout from "../layouts/MainLayout";

import "../styles/auth.css";

import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [mensaje, setMensaje] = useState(false);

  const [password, setPassword] = useState("");

  const [email, setEmail] = useState("");

  const [nombre, setNombre] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    const usuario = {
      nombre,
      email,
      password
    };

    console.log(usuario)

    const usuarios= 
      JSON.parse(
        localStorage.getItem("usuarios")
      ) || [];

    usuarios.push(usuario)

    localStorage.setItem(
      "usuarios",
      JSON.stringify(usuarios)
    );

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
              value={nombre}
              onChange={(e) =>
                setNombre(e.target.value)
              }
            />

            <input
              type="email"
              placeholder="Correo electrónico"
              required
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <input
              type="password"
              placeholder="Contraseña"
              required
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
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