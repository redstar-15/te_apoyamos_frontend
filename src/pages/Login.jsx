import { useState } from "react";

import MainLayout from "../layouts/MainLayout";

import "../styles/auth.css";

import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [mensaje, setMensaje] = useState(false);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {

   e.preventDefault();
   const usuarios =
     JSON.parse(
      localStorage.getItem("usuarios")
    ) || [];

    console.log(usuarios)
    
   const usuarioEncontrado =
    usuarios.find(
      (usuario) => 
        usuario.email === email &&
        usuario.password === password
    );

        
   if (usuarioEncontrado){ 
      setMensaje(true);
       
      localStorage.setItem(
        "usuarioActivo",
        JSON.stringify(usuarioEncontrado)
      );

      setTimeout(() => {
        navigate("/");
      }, 1500);

    } else {
          alert("Correo o contraseña incorrectos");

        }
        
  };

  return (
    <MainLayout>

      <section className="auth-section">

        <div className="auth-container">

          <h1>
            Iniciar Sesión
          </h1>

          <form
            className="auth-form"
            onSubmit={handleSubmit}
          >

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

            <button>
              Ingresar
            </button>

            {
              mensaje && (
                <div className="auth-message">

                  ✅ Inicio de sesión simulado correctamente.

                </div>
              )
            }

          </form>

        </div>

      </section>

    </MainLayout>
  );
}

export default Login;