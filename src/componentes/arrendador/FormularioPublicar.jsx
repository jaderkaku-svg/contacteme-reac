import React, { useState } from 'react';
import '../../estilos/publicar.css';

/**
 * COMPONENTE: FormularioPublicar
 * Maneja la creación de nuevas publicaciones de inmuebles, incluyendo carga de imágenes.
 */
const FormularioPublicar = () => {
  // 1. ESTADO DEL FORMULARIO: Agrupamos todos los campos de texto en un solo objeto
  const [formData, setFormData] = useState({
    ubicacion: '',
    direccion: '',
    tipoInmueble: '',
    precio: '',
    administracionIncluida: false, // Controla si el checkbox está marcado
    valorAdmin: '',
    habitaciones: '',
    banos: '',
    garage: '',
    descripcion: '',
    telefono: ''
  });
  
  // 2. ESTADOS DE IMÁGENES:
  const [imagenes, setImagenes] = useState([]); // Guarda los archivos reales (Files)
  const [previews, setPreviews] = useState([]); // Guarda las URLs temporales para mostrar la miniatura
  const [error, setError] = useState('');     // Maneja mensajes de validación

  /**
   * FUNCIÓN: handleChange
   * Detecta cambios en cualquier input del formulario.
   * Maneja tanto texto/números como checkboxes (booleano).
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      // Si el input es un checkbox, guardamos 'checked', de lo contrario 'value'
      [name]: type === 'checkbox' ? checked : value
    });
  };

  /**
   * FUNCIÓN: handleImagenes
   * Procesa la selección de fotos y genera las vistas previas.
   */
  const handleImagenes = (e) => {
    // Convertimos la FileList en un Array para poder usar .map y .filter
    const files = Array.from(e.target.files);
    
    // Validación de cantidad máxima
    if (files.length > 10) {
      setError('Máximo 10 fotos permitidas');
      return;
    }
    
    setError(''); // Limpiamos errores si la cantidad es correcta
    setImagenes(files);
    
    // GENERACIÓN DE PREVIEWS: 
    // Creamos URLs temporales (blob) para que el navegador pueda mostrar las fotos antes de subirlas
    const nuevosPreviews = files.map(file => URL.createObjectURL(file));
    setPreviews(nuevosPreviews);
  };

  /**
   * FUNCIÓN: handleSubmit
   * Se ejecuta al intentar enviar el formulario.
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que la página se recargue
    
    // Validación: Al menos una foto es obligatoria
    if (imagenes.length < 1) {
      setError('Sube al menos 1 foto del inmueble');
      return;
    }
    
    // LÓGICA DE ENVÍO: 
    // Aquí es donde conectarías con tu backend (Java/Spring Boot, etc.)
    console.log('Datos del inmueble:', formData);
    console.log('Imágenes listas para subir:', imagenes);
    
    alert('¡Inmueble publicado exitosamente!');
    // Aquí podrías limpiar el formulario o redirigir al usuario al Dashboard
  };

  return (
    <div className="publicar-container">
      <h1 className="display-titulo">Publicar inmueble</h1>
      
      <form onSubmit={handleSubmit} className="form-publicar">
        
        {/* SECCIÓN 1: UBICACIÓN */}
        <section className="form-section">
          <h2 className="section-title">📍 Ubicación Del Inmueble</h2>
          <div className="form-group">
            <label>Dirección o punto de referencia</label>
            <input
              type="text"
              name="ubicacion"
              value={formData.ubicacion}
              onChange={handleChange}
              placeholder="Ej: Calle 10 # 5-20, Edificio El Sol"
              required
            />
          </div>
        </section>
        
        {/* SECCIÓN 2: TIPO Y PRECIO */}
        <section className="form-section">
          <h2 className="section-title">💰 Información y Valor</h2>
          <div className="form-row">
            <div className="form-group">
              <label>Tipo de inmueble</label>
              <select name="tipoInmueble" value={formData.tipoInmueble} onChange={handleChange} required>
                <option value="">Seleccionar</option>
                <option value="apartamento">Apartamento</option>
                <option value="casa">Casa</option>
                <option value="estudio">Apartaestudio</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Precio de arriendo</label>
              <input
                type="number"
                name="precio"
                value={formData.precio}
                onChange={handleChange}
                placeholder="$ 0"
                required
              />
            </div>
          </div>

          <div className="form-group checkbox-container">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="administracionIncluida"
                checked={formData.administracionIncluida}
                onChange={handleChange}
              />
              <span>Administración incluida en el precio</span>
            </label>
          </div>
          
          {/* LÓGICA CONDICIONAL: Solo mostramos este campo si la admin NO está incluida */}
          {!formData.administracionIncluida && (
            <div className="form-group animate-fade-in">
              <label>Valor de administración por separado</label>
              <input
                type="number"
                name="valorAdmin"
                value={formData.valorAdmin}
                onChange={handleChange}
                placeholder="$ 0"
              />
            </div>
          )}
        </section>

        {/* SECCIÓN 3: DETALLES TÉCNICOS */}
        <section className="form-section">
          <div className="form-row">
            <div className="form-group">
              <label>Habitaciones</label>
              <select name="habitaciones" value={formData.habitaciones} onChange={handleChange} required>
                <option value="">-</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4+</option>
              </select>
            </div>
            <div className="form-group">
              <label>Baños</label>
              <select name="banos" value={formData.banos} onChange={handleChange} required>
                <option value="">-</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>
            </div>
          </div>
        </section>
        
        {/* SECCIÓN 4: DESCRIPCIÓN Y MULTIMEDIA */}
        <section className="form-section">
          <h2 className="section-title">📝 Descripción y Fotos</h2>
          <div className="form-group">
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              maxLength="500"
              rows="4"
              placeholder="Describe los beneficios, cercanía a transporte, etc."
              required
            />
            <div className="char-count">
              {formData.descripcion.length} / 500
            </div>
          </div>
          
          <div className="upload-box">
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImagenes}
              id="input-fotos"
              hidden
            />
            <label htmlFor="input-fotos" className="btn-upload">
              📷 Seleccionar Fotos
            </label>
            <p className="upload-info">Máximo 10 fotos en formato JPG o PNG</p>
          </div>
          
          {/* Muestra las miniaturas de las imágenes seleccionadas */}
          {previews.length > 0 && (
            <div className="previews-grid">
              {previews.map((url, i) => (
                <div key={i} className="preview-card">
                  <img src={url} alt="Vista previa" />
                </div>
              ))}
            </div>
          )}
        </section>
        
        {/* SECCIÓN 5: CONTACTO */}
        <section className="form-section">
          <h2 className="section-title">📞 Datos de contacto</h2>
          <div className="form-group">
            <label>Número de WhatsApp / Teléfono</label>
            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="Ej: 300 123 4567"
              required
            />
          </div>
        </section>
        
        {/* MENSAJES DE ERROR */}
        {error && <div className="alert-error">{error}</div>}
        
        <button type="submit" className="btn-submit-main">
          Publicar Inmueble Ahora
        </button>
      </form>
    </div>
  );
};

export default FormularioPublicar;