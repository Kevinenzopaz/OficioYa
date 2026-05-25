import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import apiFetch from '../../Services/apiClient';
import './contrato.css';
import { useContext } from 'react';
import { UserContext } from '../../context/trabajadorContext';

const Contrato = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [contrato, setContrato] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imagenSeleccionada, setImagenSeleccionada] = useState(null);
  const { contextData } = useContext(UserContext);
  const isTrabajador = contextData?.rol === 'trabajador';

  useEffect(() => {
    const cargarContrato = async () => {
      try {
        setLoading(true);
        const data = await apiFetch(`/contrato/${id}`);
        setContrato(data);
      } catch (err) {
        toast.error('No se pudo cargar el contrato');
      } finally {
        setLoading(false);
      }
    };

    if (id) cargarContrato();
  }, [id]);

  const actualizarEstado = async (nuevoEstado, mensajeExito) => {
    try {
      await apiFetch(`/contrato/${id}`, {
        method: 'PUT',
        body: JSON.stringify({ estado: nuevoEstado }),
      });
      setContrato({ ...contrato, estado: nuevoEstado });
      toast.success(mensajeExito);
      
      if (nuevoEstado === 'aceptado') navigate('/trabajadorProfile');
      if (nuevoEstado === 'rechazado') navigate('/home');
      
    } catch (err) {
      toast.error('Error al actualizar la solicitud');
    }
  };

  if (loading) {
    return <div className="contrato-page-wrapper"><div className="loading-spinner">Cargando detalles...</div></div>;
  }

  if (!contrato) {
    return <div className="contrato-page-wrapper"><div className="error-message">Contrato no encontrado</div></div>;
  }

  return (
    <div className="contrato-page-wrapper">
      <div className="contrato-main-container">
        
        <div className="contrato-content-left">
          <div className="contrato-header-info">
            <span className="oficio-badge">{contrato.servicioTitulo || 'Servicio'}</span>
            <h1 className="contrato-title">{contrato.titulo}</h1>
          </div>

          <div className="contrato-section">
            <h3>Descripción del Servicio</h3>
            <p className="contrato-desc">{contrato.descripcion}</p>
          </div>

          <div className="contrato-contact-grid">
            <div className="contact-card">
              <div className="icon-wrapper">📞</div>
              <div className="contact-info">
                <span className="label">Número de contacto</span>
                <span className="value">{contrato.telefono || 'No especificado'}</span>
              </div>
            </div>
            <div className="contact-card">
              <div className="icon-wrapper">📍</div>
              <div className="contact-info">
                <span className="label">Ubicación del trabajo</span>
                <span className="value">{contrato.ubicacion || 'No especificada'}</span>
              </div>
            </div>
          </div>

          <div className="contrato-section">
            <h3>Fotos de Referencia</h3>
            {contrato.fotos && contrato.fotos.length > 0 ? (
              <div className="gallery-grid">
                {contrato.fotos.map((foto, index) => (
                  <img 
                    key={index} 
                    src={foto} 
                    alt={`Referencia ${index + 1}`} 
                    className="gallery-img" 
                    onClick={() => setImagenSeleccionada(foto)} 
                  />
                ))}
              </div>
            ) : (
              <div className="empty-gallery">
                El cliente no adjuntó imágenes de referencia para este trabajo.
              </div>
            )}
          </div>
          
        </div>

        <aside className="contrato-sidebar-right">
          <div className="status-panel">
            <h4>Estado Actual</h4>
            <span className={`contrato-status-badge state-${contrato.estado}`}>
              {contrato.estado}
            </span>
          </div>

         {isTrabajador ? (
          <div className="action-panel">
            <p className="action-hint">Seleccione una acción para esta solicitud:</p>
            
            <button
              className="btn-action btn-accept"
              onClick={() => actualizarEstado('aceptado', 'Contrato aceptado exitosamente')}
              disabled={contrato.estado !== 'pendiente' && contrato.estado !== 'revision'}
            >
              Aceptar Contrato
            </button>
            
            <button
              className="btn-action btn-review"
              onClick={() => actualizarEstado('revision', 'Formulario en estado de revisión')}
              disabled={contrato.estado !== 'pendiente'}
            >
              Poner en Revisión
            </button>
            
            <button
              className="btn-action btn-reject"
              onClick={() => actualizarEstado('rechazado', 'Contrato cancelado')}
              disabled={contrato.estado !== 'pendiente' && contrato.estado !== 'revision'}
            >
              Rechazar Solicitud
            </button>
          </div>
         ) : (
          <div className="action-panel" style={{ textAlign: 'center', color: '#64748b' }}>
            <p>El profesional revisará los datos de tu solicitud y te enviará una respuesta a la brevedad.</p>
          </div>
         )}
        </aside>
      </div>

      {imagenSeleccionada && (
        <div className="contrato-image-modal" onClick={() => setImagenSeleccionada(null)}>
          <span className="close-modal-btn">&times;</span>
          <img src={imagenSeleccionada} alt="Ampliación" className="contrato-image-modal-content" />
        </div>
      )}

    </div>
  );
};

export default Contrato;