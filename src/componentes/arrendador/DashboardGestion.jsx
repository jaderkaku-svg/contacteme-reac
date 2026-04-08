import React, { useState } from 'react';
import '../../estilos/dashboard.css';  // ← IMPORTACIÓN: Sube dos niveles para buscar la carpeta de estilos

/**
 * COMPONENTE: DashboardGestions
 * Este componente renderiza una tabla administrativa para que el usuario 
 * pueda ver, editar y eliminar sus publicaciones de inmuebles.
 */
const DashboardGestions = () => {
  
  // ESTADO: 'inmuebles' almacena la lista que vemos en pantalla.
  // setInmuebles es la función que usaremos para actualizar esa lista (borrar o editar).
  const [inmuebles, setInmuebles] = useState([
    {
      id: 1,
      titulo: 'Apartamento en Valle del Lili',
      precio: 3200000,
      ubicacion: 'Cali, Valle del Cauca',
      estado: 'activo'
    },
    {
      id: 2,
      titulo: 'Apartamento en Piedraluna',
      precio: 2900000,
      ubicacion: 'Cali, Cundinamarca',
      estado: 'activo'
    }
  ]);

  /**
   * FUNCIÓN: handleEliminar
   * Se ejecuta al hacer clic en el botón de eliminar.
   * @param id Identificador único del inmueble a remover.
   */
  const handleEliminar = (id) => {
    // Mostramos una alerta de confirmación del navegador
    if (window.confirm('¿Estás seguro de eliminar este inmueble?')) {
      
      // LÓGICA DE FILTRADO:
      // Creamos una nueva lista que contiene todos los inmuebles MENOS el que tiene el ID que recibimos.
      const nuevosInmuebles = inmuebles.filter(inmueble => inmueble.id !== id);
      
      // Actualizamos el estado para que React vuelva a dibujar la tabla sin el elemento eliminado.
      setInmuebles(nuevosInmuebles);
    }
  };

  /**
   * FUNCIÓN: handleEditar
   * @param id ID del inmueble que se desea modificar.
   */
  const handleEditar = (id) => {
    // Espacio reservado para lógica futura (abrir un modal o navegar a un formulario de edición)
    alert('Funcionalidad de edición en desarrollo');
  };

  /**
   * FUNCIÓN: formatearPrecio
   * Convierte un número simple en un formato de moneda legible (Peso Colombiano).
   * @param precio Valor numérico (ej: 3000000)
   * @returns String formateado (ej: $ 3.000.000)
   */
  const formatearPrecio = (precio) => {
    return '$ ' + precio.toLocaleString('es-CO');
  };

  return (
    <div className="dashboard-container">
      <h1 className="mb-4">Mis Inmuebles</h1>
      
      <div className="tabla-gestion shadow-sm">
        <table className="table">
          <thead>
            <tr>
              <th>Título</th>
              <th>Ubicación</th>
              <th>Precio</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {/* RENDERIZADO DINÁMICO:
                Usamos .map() para convertir cada objeto del arreglo en una fila de la tabla (<tr>).
            */}
            {inmuebles.map((inmueble) => (
              // La 'key' es obligatoria en React para que el motor sepa qué fila es cuál si algo cambia.
              <tr key={inmueble.id}>
                <td>{inmueble.titulo}</td>
                <td>{inmueble.ubicacion}</td>
                <td>{formatearPrecio(inmueble.precio)}</td>
                <td>
                  {/* Badge dinámico: la clase CSS cambia según el valor de 'inmueble.estado' */}
                  <span className={`estado-badge ${inmueble.estado}`}>
                    {inmueble.estado === 'activo' ? 'Activo' : 'Inactivo'}
                  </span>
                </td>
                <td className="acciones">
                  {/* BOTÓN EDITAR */}
                  <button 
                    onClick={() => handleEditar(inmueble.id)} 
                    className="btn-editar me-2"
                  >
                    ✏️ Editar
                  </button>
                  
                  {/* BOTÓN ELIMINAR */}
                  <button 
                    onClick={() => handleEliminar(inmueble.id)} 
                    className="btn-eliminar"
                  >
                    🗑️ Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardGestions;