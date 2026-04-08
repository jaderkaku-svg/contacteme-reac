import React, { useState } from 'react';
import BotonesContacto from '../comunes/BotonesContacto';
import '../../estilos/galeria.css';

/**
 * COMPONENTE: TarjetaInmueble
 * Muestra la información resumida de un apartamento o casa en la galería.
 * @param {Object} inmueble - Objeto con toda la información del inmueble.
 */
const TarjetaInmueble = ({ inmueble }) => {
  // 1. ESTADO LOCAL: Controla si la descripción se muestra completa o recortada.
  const [mostrarDetalles, setMostrarDetalles] = useState(false);

  // 2. FORMATEO DE DATOS: 
  // Convertimos los números a formato de moneda colombiana (ej: 3.200.000)
  const precioFormateado = inmueble.precio.toLocaleString('es-CO');
  
  // Lógica condicional para el texto de administración:
  // Si el valor de admin es mayor a 0, crea el texto; si es 0 o null, queda vacío.
  const adminFormateado = inmueble.admin 
    ? `+ $ ${inmueble.admin.toLocaleString('es-CO')} admin` 
    : '';

  return (
    <div className="tarjeta-inmueble">
      {/* SECCIÓN: Imagen del inmueble */}
      <div className="tarjeta-imagen">
        <img src={inmueble.imagen} alt={inmueble.titulo} />
      </div>
      
      {/* SECCIÓN: Información detallada */}
      <div className="tarjeta-contenido">
        
        {/* Contenedor de Precios */}
        <div className="precio-container">
          <h3 className="precio-principal">$ {precioFormateado}</h3>
          {/* Si hay valor de admin, renderizamos el span, si no, React no dibuja nada */}
          {adminFormateado && <span className="admin-text">{adminFormateado}</span>}
        </div>
        
        {/* Ubicación y Título */}
        <h4 className="ubicacion-texto">{inmueble.ubicacion}</h4>
        <p className="titulo-anuncio-negrita">{inmueble.titulo}</p>
        
        {/* Características Rápidas (Iconos visuales en CSS) */}
        <div className="caracteristicas-iconos">
          <span title="Habitaciones">🛏️ {inmueble.habitaciones} Habs</span>
          <span title="Baños">🚿 {inmueble.banos} Baños</span>
          <span title="Área total">📏 {inmueble.area} m²</span>
        </div>
        
        {/* DESCRIPCIÓN DINÁMICA:
            Si 'mostrarDetalles' es true, muestra todo el texto.
            Si es false, corta el texto en el caracter 100 y añade puntos suspensivos.
        */}
        <p className="descripcion-texto">
          {mostrarDetalles 
            ? inmueble.descripcion 
            : `${inmueble.descripcion.substring(0, 100)}...`
          }
        </p>
        
        {/* BOTÓN "VER MÁS": Cambia el estado opuesto al actual (!false = true) */}
        <button 
          className="btn-toggle-detalles"
          onClick={() => setMostrarDetalles(!mostrarDetalles)}
        >
          {mostrarDetalles ? 'Ver menos' : 'Ver más detalles'}
        </button>
        
        <hr className="separador-tarjeta" />
        
        {/* COMPONENTE REUTILIZABLE: Botones de WhatsApp, Llamada, etc. */}
        <BotonesContacto telefono="3001234567" />
      </div>
    </div>
  );
};

export default TarjetaInmueble;