import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // ← ¡Fundamental para las rutas!
import './index.css'; // Estilos base (fuentes, reseteo de márgenes)
import App from './App'; // El componente principal que contiene todo

/**
 * 1. SELECCIÓN DEL NODO RAÍZ:
 * ReactDOM.createRoot busca el <div> con id="root" en tu archivo public/index.html.
 * Es allí donde se "dibujará" toda tu aplicación.
 */
const root = ReactDOM.createRoot(document.getElementById('root'));

/**
 * 2. RENDERIZADO:
 */
root.render(
  // StrictMode ayuda a encontrar problemas comunes en el código durante el desarrollo.
  <React.StrictMode>
    
    {/* BROWSERROUTER: 
      Es el "cerebro" de la navegación. Debe envolver a <App /> para que 
      componentes como el Header, Login o Registro puedan usar 
      useNavigate() o los componentes <Link /> sin errores.
    */}
    <BrowserRouter>
      <App />
    </BrowserRouter>

  </React.StrictMode>
);