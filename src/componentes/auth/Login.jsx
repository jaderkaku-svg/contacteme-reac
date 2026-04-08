import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../estilos/login.css';

/**
 * COMPONENTE: Login
 * Maneja el acceso de usuarios y la persistencia inicial de la sesión.
 * @param {Function} onLogin - Función que actualiza el estado global del usuario en App.tsx.
 */
const Login = ({ onLogin }) => {
  // 1. ESTADOS LOCALES: Capturan la información del formulario
  const [tipoUsuario, setTipoUsuario] = useState('arrendatario'); // Por defecto es arrendatario
  const [email, setEmail] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  
  // Hook de React Router para redirigir al usuario después de loguearse
  const navigate = useNavigate();

  /**
   * FUNCIÓN: handleSubmit
   * Procesa el intento de ingreso.
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Detiene la recarga de la página
    
    // VALIDACIÓN BÁSICA: Verificamos que los campos no estén vacíos
    if (!email || !contrasena) {
      setError('Por favor completa todos los campos');
      return;
    }
    
    // SIMULACIÓN DE AUTENTICACIÓN:
    // En un proyecto real, aquí haría un 'fetch' a tu base de datos (API)
    const usuario = {
      id: 1,
      nombre: email.split('@')[0], // Usamos la primera parte del correo como nombre temporal
      email: email,
      tipo: tipoUsuario
    };
    
    // PERSISTENCIA: Guardamos los datos en el navegador para que al recargar
    // la página, el usuario no tenga que volver a loguearse de inmediato.
    localStorage.setItem('usuario', JSON.stringify(usuario));
    
    // AVISO AL PADRE: Ejecutamos la función recibida por props para actualizar la App
    onLogin(usuario);
    
    // REDIRECCIÓN: Enviamos al usuario a la página de inicio (Home)
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-card shadow-lg">
        <h2 className="text-center mb-4">Bienvenido a Arrienda Fácil</h2>
        
        <form onSubmit={handleSubmit}>
          
          {/* SECCIÓN: Selección de Rol (Radio Buttons) */}
          <div className="form-group mb-3">
            <label className="fw-bold mb-2 d-block">Tipo de usuario</label>
            <div className="tipo-usuario-options">
              <label className="radio-label me-3">
                <input
                  type="radio"
                  value="arrendatario"
                  checked={tipoUsuario === 'arrendatario'}
                  onChange={(e) => setTipoUsuario(e.target.value)}
                />
                <span> Busco arrendar</span>
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  value="arrendador"
                  checked={tipoUsuario === 'arrendador'}
                  onChange={(e) => setTipoUsuario(e.target.value)}
                />
                <span> Quiero arrendar mi propiedad</span>
              </label>
            </div>
          </div>
          
          {/* SECCIÓN: Credenciales */}
          <div className="form-group mb-3">
            <label>Correo electrónico</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
            />
          </div>
          
          <div className="form-group mb-3">
            <label>Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          
          {/* SECCIÓN: Términos Legales */}
          <div className="form-group checkbox-group mb-3">
            <label className="small">
              <input type="checkbox" required className="me-2" />
              Acepto el tratamiento de datos personales según política de privacidad
            </label>
          </div>
          
          {/* MENSAJES DE ERROR DINÁMICOS */}
          {error && <div className="alert alert-danger py-2">{error}</div>}
          
          <button type="submit" className="btn btn-primary w-100 py-2 fw-bold">
            Ingresar
          </button>
        </form>
        
        {/* ENLACE DE NAVEGACIÓN: Permite ir al registro si no tiene cuenta */}
        <div className="registro-link text-center mt-4">
          ¿No tienes una cuenta? <Link to="/registro" className="text-decoration-none">Regístrate ahora</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;