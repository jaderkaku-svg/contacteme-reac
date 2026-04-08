import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom'; // Añadimos useNavigate
import Header from './componentes/comunes/Header';
import Footer from './componentes/comunes/Footer';
import Login from './componentes/auth/Login';
import Registro from './componentes/auth/Registro';
import FormularioPublicar from './componentes/arrendador/FormularioPublicar';
import GaleriaInmuebles from './componentes/arrendatario/GaleriaInmuebles';
import DashboardGestion from './componentes/arrendador/DashboardGestion';

function App() {
  const navigate = useNavigate(); // Hook para redirecciones

  // 1. ESTADO GLOBAL: Recupera el usuario del localStorage al cargar la página
  const [usuario, setUsuario] = useState(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    try {
      return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
    } catch (error) {
      console.error("Error al parsear el usuario del localStorage", error);
      return null;
    }
  });

  /**
   * FUNCIÓN: handleLogin
   * Se pasa al componente <Login />. Cuando el usuario entra,
   * actualiza el estado y guarda en el navegador.
   */
  const handleLogin = (datosUsuario) => {
    setUsuario(datosUsuario);
    localStorage.setItem('usuario', JSON.stringify(datosUsuario));
    // Redirigimos al inicio o al dashboard después de loguear
    navigate(datosUsuario.tipo === 'arrendador' ? '/dashboard' : '/');
  };

  /**
   * FUNCIÓN: handleLogout
   * Se pasa al <Header />. Al ejecutarse, limpia todo y 
   * fuerza a React a redibujar la interfaz sin usuario.
   */
  const handleLogout = () => {
    setUsuario(null);
    localStorage.removeItem('usuario');
    navigate('/login'); // Redirigir al login inmediatamente
  };

  return (
    <div className="App">
      {/* IMPORTANTE: Pasamos 'usuario' para que el Header sepa qué mostrar
          y 'onLogout' para que el botón "Salir" funcione.
      */}
      <Header usuario={usuario} onLogout={handleLogout} />
      
      <main style={{ minHeight: '80vh' }}> {/* Asegura que el footer no suba mucho */}
        <Routes>
          <Route path="/" element={<GaleriaInmuebles />} />
          
          {/* Le pasamos la función handleLogin al componente Login */}
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          
          <Route path="/registro" element={<Registro />} />
          <Route path="/publicar" element={<FormularioPublicar />} />
          <Route path="/dashboard" element={<DashboardGestion />} />
          
          {/* Ruta por defecto (404) o redirección si no existe la ruta */}
          <Route path="*" element={<GaleriaInmuebles />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;