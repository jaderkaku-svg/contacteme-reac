import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../estilos/login.css';

/**
 * COMPONENTE: Registro
 * Permite a los nuevos usuarios crear una cuenta y define su rol inicial.
 */
const Registro = () => {
  // 1. ESTADO AGRUPADO: Usamos un objeto para manejar todos los campos del formulario a la vez.
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    contrasena: '',
    tipoUsuario: 'arrendatario' // Valor por defecto
  });

  const [error, setError] = useState('');
  const navigate = useNavigate(); // Hook para redirección tras el registro

  /**
   * FUNCIÓN: handleChange
   * Manejador universal para todos los inputs.
   * Usa el atributo 'name' del input para saber qué parte del estado actualizar.
   */
  const handleChange = (e) => {
    setFormData({
      ...formData, // Mantenemos los datos que ya estaban
      [e.target.name]: e.target.value // Actualizamos solo el campo que cambió
    });
  };

  /**
   * FUNCIÓN: handleSubmit
   * Gestiona el envío de los datos de registro.
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que el navegador recargue la página
    
    // VALIDACIÓN: Verificación manual de campos obligatorios
    if (!formData.nombre || !formData.email || !formData.contrasena) {
      setError('Por favor completa todos los campos');
      return;
    }
    
    // SIMULACIÓN DE GUARDADO:
    // Creamos un objeto de usuario incluyendo un ID único generado con la fecha actual.
    const nuevoUsuario = {
      id: Date.now(),
      ...formData
    };
    
    // PERSISTENCIA LOCAL: Guardamos al nuevo usuario en el almacenamiento del navegador.
    // JSON.stringify es necesario porque localStorage solo guarda texto plano.
    localStorage.setItem('usuario', JSON.stringify(nuevoUsuario));
    
    // ÉXITO: Redirigimos al usuario a la página principal tras registrarse.
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-card shadow">
        <h2 className="text-center mb-4">Crear cuenta en Arrienda Fácil</h2>
        
        <form onSubmit={handleSubmit}>
          {/* CAMPO: NOMBRE */}
          <div className="form-group mb-3">
            <label className="fw-bold">Nombre completo</label>
            <input
              type="text"
              name="nombre" // El 'name' debe coincidir con la clave en el estado formData
              className="form-control"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Ej: Juan Pérez"
              required
            />
          </div>
          
          {/* CAMPO: EMAIL */}
          <div className="form-group mb-3">
            <label className="fw-bold">Correo electrónico</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@email.com"
              required
            />
          </div>
          
          {/* CAMPO: CONTRASEÑA */}
          <div className="form-group mb-3">
            <label className="fw-bold">Contraseña</label>
            <input
              type="password"
              name="contrasena"
              className="form-control"
              value={formData.contrasena}
              onChange={handleChange}
              placeholder="Crea una clave segura"
              required
            />
          </div>
          
          {/* SECCIÓN: SELECCIÓN DE ROL */}
          <div className="form-group mb-3">
            <label className="fw-bold d-block mb-2">Tipo de usuario</label>
            <div className="d-flex gap-3">
              <label className="radio-label">
                <input
                  type="radio"
                  name="tipoUsuario"
                  value="arrendatario"
                  checked={formData.tipoUsuario === 'arrendatario'}
                  onChange={handleChange}
                  className="me-1"
                />
                Busco arrendar
              </label>
              <label className="radio-label">
                <input
                  type="radio"
                  name="tipoUsuario"
                  value="arrendador"
                  checked={formData.tipoUsuario === 'arrendador'}
                  onChange={handleChange}
                  className="me-1"
                />
                Quiero arrendar mi propiedad
              </label>
            </div>
          </div>
          
          {/* ACEPTACIÓN DE TÉRMINOS */}
          <div className="form-check mb-4">
            <input type="checkbox" className="form-check-input" id="terminos" required />
            <label className="form-check-label small" htmlFor="terminos">
              Acepto el tratamiento de datos personales según política de privacidad
            </label>
          </div>
          
          {/* MENSAJE DE ERROR */}
          {error && <div className="alert alert-danger py-2">{error}</div>}
          
          <button type="submit" className="btn-registrarse">
            Registrarse
          </button>
        </form>
      </div>
    </div>
  );
};

export default Registro;