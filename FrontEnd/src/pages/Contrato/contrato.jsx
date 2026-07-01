import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import apiFetch from '../../Services/apiClient';
import { crearResenia, tieneResenia } from '../../Services/reseniaService';
import { UserContext } from '../../context/trabajadorContext';
import './contrato.css';

const Contrato = () => {
  const [yaTieneResenia, setYaTieneResenia] = useState(false);
  const { id } = useParams();

  const navigate = useNavigate();

  const [contrato, setContrato] = useState(null);

  const [loading, setLoading] = useState(true);

  const [imagenSeleccionada, setImagenSeleccionada] = useState(null);

  const [openResenia, setOpenResenia] = useState(false);

  const [reseniaData, setReseniaData] = useState({
    descripcion: '',
    puntaje: 1,
    fotos: []
  });
  const [errorResenia, setErrorResenia] = useState(false);

  const handleCancelResenia = () => {
    setOpenResenia(false);
    setReseniaData({ descripcion: '', puntaje: 1, fotos: [] });
    setErrorResenia(false);
  };

  const { contextData } = useContext(UserContext);

  const isTrabajador =
    contextData?.rol === 'trabajador';

  useEffect(() => {

    const cargarContrato = async () => {

      try {

        setLoading(true);

        const data =
          await apiFetch(`/contrato/${id}`);

        setContrato(data);

        const existe =
          await tieneResenia(id);

        setYaTieneResenia(existe);

      } catch (err) {

        toast.error(
          'No se pudo cargar el contrato'
        );

      } finally {

        setLoading(false);

      }

    };

    if (id) cargarContrato();

  }, [id]);

  const actualizarEstado = async (
    nuevoEstado,
    mensajeExito
  ) => {

    try {

      await apiFetch(`/contrato/${id}`, {
        method: 'PUT',
        body: JSON.stringify({
          estado: nuevoEstado
        }),
      });

      setContrato({
        ...contrato,
        estado: nuevoEstado
      });

      toast.success(mensajeExito);

      if (
        nuevoEstado === 'aceptado' ||
        nuevoEstado === 'rechazado'
      ) {

        navigate('/trabajadorProfile');

      }

    } catch (err) {

      toast.error(
        'Error al actualizar la solicitud'
      );

    }

  };

  const handleFotosResenia = (e) => {

    setReseniaData({
      ...reseniaData,
      fotos: Array.from(e.target.files)
    });

  };

  const handleCrearResenia = async () => {

    const desc = reseniaData.descripcion.trim();

    if (!desc) {
      setErrorResenia(true);
      setReseniaData(prev => ({ ...prev, descripcion: '' }));
      toast.warning('Campos incompletos');
      return;
    }

    const tieneLetras = /[a-zA-ZáéíóúÁÉÍÓÚñÑ]/.test(desc);
    if (!tieneLetras) {
      setErrorResenia(true);
      setReseniaData(prev => ({ ...prev, descripcion: '' }));
      toast.warning('La reseña debe contener texto válido');
      return;
    }

    try {

      await crearResenia({

        contratoId:
          contrato._id,

        trabajadorId:
          contrato.trabajadorId,

        usuarioId:
          contrato.usuarioId,

        descripcion:
          reseniaData.descripcion,

        puntaje:
          reseniaData.puntaje,

        fotos:
          reseniaData.fotos

      });

      toast.success(
        'Calificación enviada correctamente'
      );

      setOpenResenia(false);

      setReseniaData({
        descripcion: '',
        puntaje: 1,
        fotos: []
      });
      setYaTieneResenia(true);

    } catch (error) {

      console.error(error);

      toast.error(
        'Error al enviar la calificación'
      );

    }

  };

  if (loading) {

    return (
      <div className="contrato-page-wrapper">
        <div className="loading-spinner">
          Cargando detalles...
        </div>
      </div>
    );

  }

  if (!contrato) {

    return (
      <div className="contrato-page-wrapper">
        <div className="error-message">
          Contrato no encontrado
        </div>
      </div>
    );

  }

  return (

    <div className="contrato-page-wrapper">

      <div className="contrato-main-container">

        <div className="contrato-content-left">

          <div className="contrato-header-info">

            <span className="oficio-badge">
              {contrato.servicioTitulo || 'Servicio'}
            </span>

            <h1 className="contrato-title">
              {contrato.titulo}
            </h1>

          </div>

          <div className="contrato-section">

            <h3>
              Descripción del Servicio
            </h3>

            <p className="contrato-desc">
              {contrato.descripcion}
            </p>

          </div>

          <div className="contrato-contact-grid">

            <div className="contact-card">

              <div className="icon-wrapper">
                📞
              </div>

              <div className="contact-info">

                <span className="label">
                  Número de contacto
                </span>

                <span className="value">
                  {contrato.telefono ||
                    'No especificado'}
                </span>

              </div>

            </div>

            <div className="contact-card">

              <div className="icon-wrapper">
                📍
              </div>

              <div className="contact-info">

                <span className="label">
                  Ubicación del trabajo
                </span>

                <span className="value">
                  {contrato.ubicacion ||
                    'No especificada'}
                </span>

              </div>

            </div>

          </div>

          <div className="contrato-section">

            <h3>
              Fotos de Referencia
            </h3>

            {
              contrato.fotos &&
                contrato.fotos.length > 0 ? (

                <div className="gallery-grid">

                  {contrato.fotos.map(
                    (foto, index) => (

                      <img
                        key={index}
                        src={foto}
                        alt={`Referencia ${index + 1}`}
                        className="gallery-img"
                        onClick={() =>
                          setImagenSeleccionada(
                            foto
                          )
                        }
                      />

                    )
                  )}

                </div>

              ) : (

                <div className="empty-gallery">

                  El cliente no adjuntó imágenes
                  de referencia para este trabajo.

                </div>

              )
            }

          </div>

        </div>

        <aside className="contrato-sidebar-right">

          <div className="status-panel">

            <h4>Estado Actual</h4>

            <span
              className={`contrato-status-badge state-${contrato.estado}`}
            >
              {contrato.estado}
            </span>

          </div>

          {isTrabajador ? (

            <div className="action-panel">

              <p className="action-hint">
                Seleccione una acción para esta solicitud:
              </p>

              <button
                className="btn-action btn-accept"
                onClick={() =>
                  actualizarEstado(
                    'aceptado',
                    'Contrato aceptado exitosamente'
                  )
                }
                disabled={
                  contrato.estado !== 'pendiente' &&
                  contrato.estado !== 'revision'
                }
              >
                Aceptar Contrato
              </button>

              <button
                className="btn-action btn-review"
                onClick={() =>
                  actualizarEstado(
                    'revision',
                    'Formulario en estado de revisión'
                  )
                }
                disabled={
                  contrato.estado !== 'pendiente'
                }
              >
                Poner en Revisión
              </button>

              <button
                className="btn-action btn-reject"
                onClick={() =>
                  actualizarEstado(
                    'rechazado',
                    'Contrato cancelado'
                  )
                }
                disabled={
                  contrato.estado !== 'pendiente' &&
                  contrato.estado !== 'revision'
                }
              >
                Rechazar Solicitud
              </button>

            </div>

          ) : (

            <div
              className="action-panel"
              style={{
                textAlign: 'center',
                color: '#64748b'
              }}
            >

              <p>
                El profesional revisará los datos
                de tu solicitud y te enviará una
                respuesta a la brevedad.
              </p>

              {
                contrato.estado === 'aceptado' && (

                  yaTieneResenia ? (

                    <button
                      className="btn-add-review"
                      disabled
                      style={{ opacity: 0.6, cursor: 'not-allowed' }}
                      title="Ya enviaste tu calificación"
                    >
                      Calificar
                    </button>

                  ) : (

                    <button
                      className="btn-add-review"
                      onClick={() =>
                        setOpenResenia(true)
                      }
                    >
                      Calificar
                    </button>

                  )

                )
              }

            </div>

          )}

        </aside>

      </div>

      {
        imagenSeleccionada && (

          <div
            className="contrato-image-modal"
            onClick={() =>
              setImagenSeleccionada(null)
            }
          >

            <span className="close-modal-btn">
              &times;
            </span>

            <img
              src={imagenSeleccionada}
              alt="Ampliación"
              className="contrato-image-modal-content"
            />

          </div>

        )
      }

      {
        openResenia && (

          <div
            className="review-modal-overlay"
            onClick={handleCancelResenia}
          >

            <div
              className="review-modal"
              onClick={(e) =>
                e.stopPropagation()
              }
            >

              <h3>Calificar Trabajador</h3>

              <div className="review-form-group">

                <label>
                  Descripción
                </label>

                <textarea
                  className="review-textarea"
                  style={errorResenia ? { border: '2px solid red', outline: 'none' } : {}}
                  value={
                    reseniaData.descripcion
                  }
                  onChange={(e) => {
                    setReseniaData({
                      ...reseniaData,
                      descripcion:
                        e.target.value
                    });
                    if (errorResenia) setErrorResenia(false);
                  }}
                />

              </div>

              <div className="review-form-group">

                <label>Fotos</label>

                <div className="review-file-area">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFotosResenia}
                    className="review-file-input"
                    id="review-fotos-input"
                  />
                  <label htmlFor="review-fotos-input" className="review-file-label">
                    {reseniaData.fotos && reseniaData.fotos.length > 0 ? (
                      <span className="review-file-name">
                        {reseniaData.fotos.length === 1
                          ? reseniaData.fotos[0].name
                          : `${reseniaData.fotos.length} archivos seleccionados`}
                      </span>
                    ) : (
                      <>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                          <polyline points="17 8 12 3 7 8"></polyline>
                          <line x1="12" y1="3" x2="12" y2="15"></line>
                        </svg>
                        <span className="texto-fotos">Seleccionar fotos (opcional)</span>
                      </>
                    )}
                  </label>
                </div>

              </div>

              <div className="review-form-group">

                <label>Puntaje</label>

                <div className="review-stars">

                  {[1, 2, 3, 4, 5].map(
                    (star) => (

                      <span
                        key={star}
                        className={`material-icons review-star ${reseniaData.puntaje >=
                          star
                          ? 'active'
                          : ''
                          }`}
                        onClick={() =>
                          setReseniaData({
                            ...reseniaData,
                            puntaje: star
                          })
                        }
                      >
                        ★
                      </span>

                    )
                  )}

                </div>

              </div>

              <div className="review-actions">

                <button
                  className="review-save-btn"
                  onClick={
                    handleCrearResenia
                  }
                >
                  Enviar
                </button>

                <button
                  className="review-cancel-btn"
                  onClick={handleCancelResenia}
                >
                  Cancelar
                </button>

              </div>

            </div>

          </div>

        )
      }

    </div>

  );

};

export default Contrato;