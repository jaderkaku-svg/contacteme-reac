import React from 'react';
import '../../estilos/App.css'; // ← Importa los estilos globales para el pie de página

/**
 * COMPONENTE: Footer
 * Es el pie de página de la aplicación. Se suele colocar al final del archivo App.tsx
 * para que aparezca en todas las rutas (Inicio, Registro, etc.).
 */
const Footer = () => {
  return (
    <footer className="footer">
      {/* Usamos la clase 'container' para mantener el contenido alineado 
          con el resto de la página (márgenes laterales).
      */}
      <div className="container footer-container">
        
        {/* Bloque de información principal del sitio */}
        <div className="footer-info text-center">
          {/* Nombre comercial o Eslogan */}
          <p className="fw-bold mb-1">📞 Contáctame</p>
          <p className="fst-italic mb-2">Arrienda fácil - Vive feliz</p>
          
          {/* DERECHOS DE AUTOR: 
              Es buena práctica incluir el año y el nombre de la empresa/proyecto.
          */}
          <p className="copyright small opacity-75">
            © 2024 Todos los derechos reservados
          </p>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;