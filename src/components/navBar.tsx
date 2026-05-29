import { Link, NavLink, useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import "./NavBar.css";

/* =========================
   NAVBAR PUBLIC
========================= */

export function NavbarPublic() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* LEFT */}
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            UCORP
          </Link>

          <div className="navbar-links">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Home
            </NavLink>
            <NavLink
              to="/Nosotros"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Nosotros
            </NavLink>
            <NavLink
              to="/Programas"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Programas
            </NavLink>
            <NavLink
              to="/CasosDeExito"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Casos de éxito
            </NavLink>
            <NavLink
              to="/ComoFunciona"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Cómo funciona
            </NavLink>
            <NavLink
              to="/Contacto"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Contacto
            </NavLink>
          </div>
        </div>

        {/* RIGHT */}
        <div className="navbar-actions">
          <Link to="/ProgramasAuth" className="navbar-btn-outline">
            Ingresar
          </Link>
          <Link to="/solicitar-diagnostica" className="navbar-btn-primary">
            Solicitar diagnóstica
          </Link>
        </div>
      </div>
    </nav>
  );
}

/* =========================
   NAVBAR AUTH
========================= */

export function NavbarAuth() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* LEFT */}
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            UCORP
          </Link>

          <div className="navbar-links">
            <NavLink
              to="/Explorar"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Explorar
            </NavLink>
            <NavLink
              to="/MisProgramas"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Mis programas
            </NavLink>
            <NavLink
              to="/ProgramasAuth"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Programas
            </NavLink>
            <NavLink
              to="/DetallesDeCurso"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Detalles de curso
            </NavLink>
          </div>
        </div>

        {/* RIGHT */}
        <div className="navbar-actions">
          <button className="navbar-profile">
            Sarah
            <ChevronDown size={16} />
          </button>
          <button onClick={handleLogout} className="navbar-btn-primary">
            Cerrar sesión
          </button>
        </div>
      </div>
    </nav>
  );
}
