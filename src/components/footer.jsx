import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer-custom mt-5">
      <div className="container py-4">

        <div className="row text-center text-md-start">

          <div className="col-md-4 mb-4">
            <h5>Contacto</h5>

            <p>📧 contacto@teapoyamos.com</p>
            <p>📞 +57 300 123 4567</p>
          </div>

          <div className="col-md-4 mb-4">
            <h5>Trabaja con Nosotros</h5>

             <Link to="/TrabajaConNosotros">
                Unete a nuestro equipo de trabajo
             </Link>
          </div>

          <div className="col-md-4 mb-4">
            <h5>Panel Administrativo</h5>

            <p>
              Accede a tu espacio de trabajo.
            </p>
          </div>

        </div>

        <hr />

        <p className="text-center mb-0">
          © 2025 Te Apoyamos S.A.S.
        </p>

      </div>
    </footer>
  );
}

export default Footer;