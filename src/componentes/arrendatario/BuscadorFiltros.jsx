import React, { useState } from 'react';
import '../../estilos/galeria.css'; // ← Asegúrate de que la ruta coincida con tu carpeta de CSS

/**
 * COMPONENTE: BuscadorFiltros
 * @param {Function} onBuscar - Función que recibe desde el padre para enviarle el texto de búsqueda.
 */
const BuscadorFiltros = ({ onBuscar }) => {
  // 1. ESTADO LOCAL: Controla lo que el usuario escribe en tiempo real dentro del input.
  const [terminoBusqueda, setTerminoBusqueda] = useState('');

  /**
   * FUNCIÓN: handleSubmit
   * Se ejecuta cuando el usuario presiona Enter o hace clic en el botón "Buscar".
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario
    
    // Enviamos el valor actual del estado al componente padre a través de la prop onBuscar
    onBuscar(terminoBusqueda);
  };

  /**
   * FUNCIÓN: handleLimpiar
   * Borra el texto del buscador y resetea los resultados en el componente padre.
   */
  const handleLimpiar = () => {
    setTerminoBusqueda(''); // Limpia el cuadrito de texto
    onBuscar('');           // Avisa al padre que ya no hay filtro (para mostrar todo de nuevo)
  };

  return (
    <div className="buscador-container">
      {/* FORMULARIO: Agrupamos los elementos para manejar el evento 'submit' */}
      <form onSubmit={handleSubmit} className="buscador-form">
        
        {/* INPUT DE BÚSQUEDA: 
            Es un 'Componente Controlado' porque su valor depende del estado 'terminoBusqueda'
        */}
        <input
          type="text"
          placeholder="Buscar por ciudad, barrio o dirección..."
          value={terminoBusqueda}
          onChange={(e) => setTerminoBusqueda(e.target.value)} // Actualiza el estado con cada letra
          className="buscador-input"
        />

        {/* BOTÓN DE ACCIÓN: Ejecuta el submit del formulario */}
        <button type="submit" className="btn-buscar">
          🔍 Buscar
        </button>

        {/* RENDERIZADO CONDICIONAL: 
            El botón de limpiar (✖️) solo aparece si el usuario ha escrito algo.
        */}
        {terminoBusqueda && (
          <button 
            type="button" 
            onClick={handleLimpiar} 
            className="btn-limpiar"
            title="Borrar búsqueda"
          >
            ✖️ Limpiar
          </button>
        )}
      </form>
    </div>
  );
};

export default BuscadorFiltros;