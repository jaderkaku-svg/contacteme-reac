import React from 'react';
import '../../estilos/App.css'; // ← Asegúrate de que los estilos existan en esta ruta

/**
 * COMPONENTE: BotonesContacto
 * Proporciona acceso directo a los canales de comunicación.
 * @param {string} telefono - El número de contacto del anunciante.
 */
const BotonesContacto = ({ telefono }) => {
  // 1. VARIABLE DE RESPALDO: 
  // Si por alguna razón no llega el teléfono por props, usamos uno por defecto.
  const numeroTelefono = telefono || '3001234567';
  
  /**
   * FUNCIÓN: handleContactar
   * Simula el envío de un correo electrónico o apertura de un formulario interno.
   */
  const handleContactar = () => {
    alert('Formulario de contacto enviado. Te responderemos pronto.');
  };
  
  /**
   * FUNCIÓN: handleLlamar
   * Utiliza el protocolo "tel:" para abrir el marcador telefónico del dispositivo.
   */
  const handleLlamar = () => {
    window.location.href = `tel:${numeroTelefono}`;
  };
  
  /**
   * FUNCIÓN: handleWhatsApp
   * Abre la API de WhatsApp en una nueva pestaña del navegador.
   * El formato wa.me/numero es el estándar oficial.
   */
  const handleWhatsApp = () => {
    // _blank se usa para que el usuario no pierda la página de tu app
    window.open(`https://wa.me/${numeroTelefono}`, '_blank');
  };
  
  return (
    <div className="botones-contacto">
      {/* BOTÓN: Contacto por Email/Formulario */}
      <button onClick={handleContactar} className="btn-contactar">
        📧 Contactar
      </button>
      
      {/* BOTÓN: Llamada telefónica directa */}
      <button onClick={handleLlamar} className="btn-llamar">
        📞 Llamar
      </button>
      
      {/* BOTÓN: Chat de WhatsApp */}
      <button onClick={handleWhatsApp} className="btn-whatsapp">
        💬 WhatsApp
      </button>
    </div>
  );
};

export default BotonesContacto;