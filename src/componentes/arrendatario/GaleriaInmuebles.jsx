import React, { useState } from 'react';
import TarjetaInmueble from './TarjetaInmueble';
import BuscadorFiltros from './BuscadorFiltros';
import '../../estilos/galeria.css';

// 1. IMPORTACIÓN DE IMÁGENES: 
// Según tu estructura en el pantallazo, subimos dos niveles para llegar a 'assets'
import imagenLili from '../../assets/images/download.jpg'; 
import imagenPiedraluna from '../../assets/images/descarga.jfif';

/**
 * COMPONENTE: GaleriaInmuebles
 */
const GaleriaInmuebles = () => {
  // 2. ESTADO: Lista maestra de inmuebles con las variables de imagen importadas
  const [inmuebles, setInmuebles] = useState([
    {
      id: 1,
      titulo: 'Apartamento en Valle del Lili',
      precio: 3200000,
      admin: 0,
      ubicacion: 'Valle del Lili, Cali, Valle del Cauca',
      habitaciones: 3,
      banos: 2,
      area: 93,
      descripcion: 'Espectacular apartamento con full acabados...',
      imagen: imagenLili // Usamos la variable importada arriba
    },
    {
      id: 2,
      titulo: 'Apartamento en Piedraluna',
      precio: 2900000,
      admin: 354000,
      ubicacion: 'Cm. Piedraluna, Cali, Cundinamarca',
      habitaciones: 2,
      banos: 3,
      area: 72,
      descripcion: 'Apartamento en arriendo sector Cajicá-Cundinamarca...',
      imagen: imagenPiedraluna // Usamos la variable importada arriba
    }
  ]);

  // 3. ESTADO SECUNDARIO: Para el filtrado
  const [filtrados, setFiltrados] = useState(inmuebles);

  const handleBuscar = (termino) => {
    if (!termino.trim()) {
      setFiltrados(inmuebles);
      return;
    }

    const resultados = inmuebles.filter(inmueble =>
      inmueble.titulo.toLowerCase().includes(termino.toLowerCase()) ||
      inmueble.ubicacion.toLowerCase().includes(termino.toLowerCase())
    );

    setFiltrados(resultados);
  };

  return (
    <div className="galeria-container">
      <BuscadorFiltros onBuscar={handleBuscar} />
      
      <div className="resultados-info">
        <h2 className="fw-bold">Inmuebles en arriendo Colombia</h2>
        <p className="text-muted">
          Mostrando <strong>{filtrados.length}</strong> de {inmuebles.length} resultados
        </p>
      </div>
      
      <div className="cards-container">
        {filtrados.length > 0 ? (
          filtrados.map(inmueble => (
            <TarjetaInmueble key={inmueble.id} inmueble={inmueble} />
          ))
        ) : (
          <div className="text-center mt-5">
            <p className="fs-4">No encontramos inmuebles que coincidan con tu búsqueda 🏠</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GaleriaInmuebles;