import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../estilos/App.css';

/**
 * COMPONENTE: Header
 * Recibe 'usuario' para mostrar la info y 'onLogout' para limpiar el estado.
 */
const Header = ({ usuario, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Borramos el rastro físico en el navegador
    localStorage.removeItem('usuario');
    
    // 2. Avisamos al estado global de React (App.js) que el usuario es null
    if (onLogout) {
      onLogout();
    }
    
    // 3. Redirigimos al Login
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="container header-container">
        
        <div className="logo">
          <Link to="/">
            <h1>🏠 Arrienda Fácil</h1>
            <span>Vive Feliz</span>
          </Link>
        </div>
        
        <nav className="nav-menu">
          <Link to="/" className="nav-link">Inicio</Link>

          {usuario ? (
            <>
              {usuario.tipo === 'arrendador' ? (
                <Link to="/publicar" className="nav-link btn-accion">Publicar Inmueble</Link>
              ) : (
                <Link to="/buscar" className="nav-link">Buscar Inmuebles</Link>
              )}
              
              <span className="usuario-info">Hola, <strong>{usuario.nombre}</strong></span>
              
              <button onClick={handleLogout} className="btn-logout">
                Salir
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">Ingresar</Link>
              <Link to="/registro" className="nav-link btn-registro">
                Registrarse
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;