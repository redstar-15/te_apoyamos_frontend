import { Link } from "react-router-dom";
import "../styles/header.css";

function Header() {
  return (
    <header className="header">
      
      <div className="logo-container">
        <img
          src="../public/imagenes/logo-blanco.png"
          alt="Logo"
          className="logo"
        />
      </div>

      <div className="title-container">
        <h1>Te Apoyamos S.A.S.</h1>
      </div>

      <nav className="nav-menu">

        <Link to="/">Inicio</Link>

        <Link to="/servicios">
          Servicios
        </Link>

        <Link to="/Profesionales">
          Profesionales
        </Link>

        <Link to="/login">
          Iniciar sesión
        </Link>

        <Link to="/register">
          Registrarse
        </Link>

      </nav>

    </header>
  );
}

export default Header;