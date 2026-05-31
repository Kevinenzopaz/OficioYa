import { useState, useEffect, useContext, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtenerServiciosPorTrabajador, agregarImagenServicio, eliminarImagenServicio } from "../../Services/servicioService";
import {obtenerReseniasPorTrabajador} from "../../Services/reseniaService"
import { UserContext } from "../../context/trabajadorContext";
import "./ServiciosTrabajador.css";

export default function ServiciosTrabajador() {
    const { id, oficio } = useParams();
    const navigate = useNavigate();
    const { contextData } = useContext(UserContext);
    const [servicios, setServicios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedCardId, setExpandedCardId] = useState(null);
    const [modalAgregarId, setModalAgregarId] = useState(null);
    const [archivoSeleccionado, setArchivoSeleccionado] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [mensajeExito, setMensajeExito] = useState(null);
    const [modalEliminar, setModalEliminar] = useState(null);
    const [lightboxImg, setLightboxImg] = useState(null);
    const fileInputRef = useRef(null);
    const esElDueño = contextData?.id === id;
    const [resenias,setResenias] = useState([]);

    useEffect(() => {
        const cargarServicios = async () => {
            try {
                const data = await obtenerServiciosPorTrabajador(id);
                setServicios(data.filter(s => s.oficio === oficio));
            } catch (error) {
                console.error("Error al obtener los servicios:", error);
            } finally {
                setLoading(false);
            }
        };
        cargarServicios();
    }, [id, oficio]);
   useEffect(() => {

  const cargarResenias = async () => {

    try {

      const data =
        await obtenerReseniasPorTrabajador(
          id
        );
        console.log(data)
      setResenias(data);

    } catch (error) {

      console.error(error);

    }
  };

  cargarResenias();

}, [id]);
    const abrirModalAgregar = (e, servicioId) => {
        e.stopPropagation();
        setModalAgregarId(servicioId);
        setArchivoSeleccionado(null);
    };
    const cerrarModalAgregar = () => {
        setModalAgregarId(null);
        setArchivoSeleccionado(null);
    };
    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) { alert('Solo se permiten archivos de imagen'); e.target.value = ''; return; }
        if (file.size > 5 * 1024 * 1024) { alert('La imagen no debe superar los 5MB'); e.target.value = ''; return; }
        setArchivoSeleccionado(file);
    };
    const convertToBase64 = (file) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
    });
    const handleAgregar = async () => {
        if (!archivoSeleccionado || !modalAgregarId) return;
        setUploading(true);
        try {
            const base64 = await convertToBase64(archivoSeleccionado);
            const updated = await agregarImagenServicio(modalAgregarId, base64);
            setServicios(prev => prev.map(s => s._id === modalAgregarId ? updated : s));
            cerrarModalAgregar();
            setMensajeExito('Imagen agregada correctamente');
            setTimeout(() => setMensajeExito(null), 3000);
        } catch (error) {
            alert(error.message || 'Error al subir la imagen');
        } finally {
            setUploading(false);
        }
    };
    const abrirModalEliminar = (e, servicioId, imageIndex) => {
        e.stopPropagation();
        setModalEliminar({ servicioId, imageIndex });
    };
    const cerrarModalEliminar = () => setModalEliminar(null);
    const confirmarEliminar = async () => {
        if (!modalEliminar) return;
        try {
            const updated = await eliminarImagenServicio(modalEliminar.servicioId, modalEliminar.imageIndex);
            setServicios(prev => prev.map(s => s._id === modalEliminar.servicioId ? updated : s));
            cerrarModalEliminar();
        } catch (error) {
            alert(error.message || 'Error al eliminar la imagen');
        }
    };

    return (
        <div className="servicios-trabajador-container">
            <div className="servicios-banner">
                <div className="banner-top-bar">
                    <button onClick={() => navigate(-1)} className="back-button">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12"></line>
                            <polyline points="12 19 5 12 12 5"></polyline>
                        </svg>
                    </button>
                </div>
                <h1 className="servicios-oficio-title">
                    Servicios de {oficio ? oficio.charAt(0).toUpperCase() + oficio.slice(1) : ''}
                </h1>
            </div>

            <div className="servicios-list-container">
                {loading ? (
                    <p className="servicios-loading">Cargando servicios...</p>
                ) : servicios.length > 0 ? (
                    <ul className="servicios-list">
                        {servicios.map((servicio) => {
                            const isExpanded = expandedCardId === servicio._id;
                            return (
                                <li key={servicio._id} className={`servicio-list-item ${isExpanded ? 'expanded' : ''}`}
                                    onClick={() => setExpandedCardId(isExpanded ? null : servicio._id)}>
                                    <div className="servicio-item-header">
                                        <h3 className="servicio-item-title">
                                            {servicio.titulo.charAt(0).toUpperCase() + servicio.titulo.slice(1)}
                                        </h3>
                                        {esElDueño && (
                                            <button className="servicio-agregar-imagen-btn" onClick={(e) => abrirModalAgregar(e, servicio._id)}>
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                                    <polyline points="21 15 16 10 5 21"></polyline>
                                                </svg>
                                                Agregar imagen
                                            </button>
                                        )}
                                        <div className="servicio-expand-icon">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                                                style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>
                                                <polyline points="6 9 12 15 18 9"></polyline>
                                            </svg>
                                        </div>
                                    </div>
                                    <p className={`servicio-item-desc ${isExpanded ? 'show' : ''}`}>
                                        {servicio.descripcion || 'Sin descripción detallada.'}
                                    </p>
                                    {isExpanded && (
                                        <div className="servicio-imagenes-section" onClick={(e) => e.stopPropagation()}>
                                            {servicio.images && servicio.images.length > 0 ? (
                                                <div className="servicio-imagenes-grid">
                                                    {servicio.images.map((image, index) => (
                                                        <div key={index} className="servicio-imagen-wrapper">
                                                            <img src={image} alt={`Imagen ${index + 1}`} className="servicio-imagen" onClick={() => setLightboxImg(image)} />
                                                            {esElDueño && (
                                                                <button className="servicio-imagen-delete" onClick={(e) => abrirModalEliminar(e, servicio._id, index)} title="Eliminar imagen">
                                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                                        <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
                                                                    </svg>
                                                                </button>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (<p className="servicio-sin-imagenes">No hay imágenes disponibles</p>)}
                                        </div>
                                    )}
                                    <span className="servicio-read-more">{isExpanded ? 'Leer menos ↑' : 'Leer más ↓'}</span>
                                </li>
                            );
                        })}
                    </ul>
                ) : (<p className="servicios-empty">El trabajador no tiene servicios disponibles.</p>)}
            </div>

            {/* Modal Agregar Imagen */}
            {modalAgregarId && (
                <div className="modal-overlay" onClick={cerrarModalAgregar}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <h3 className="modal-title">Agregar imagen al servicio</h3>
                        <div className="modal-file-area">
                            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileSelect} className="modal-file-input" id="imagen-servicio-input" />
                            <label htmlFor="imagen-servicio-input" className="modal-file-label">
                                {archivoSeleccionado ? (
                                    <span className="modal-file-name">{archivoSeleccionado.name}</span>
                                ) : (
                                    <><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg><span>Seleccionar imagen</span></>
                                )}
                            </label>
                        </div>
                        <div className="modal-actions">
                            <button className="modal-btn modal-btn-agregar" onClick={handleAgregar} disabled={!archivoSeleccionado || uploading}>
                                {uploading ? (<><span className="servicio-upload-spinner"></span>Subiendo...</>) : 'Agregar'}
                            </button>
                            <button className="modal-btn modal-btn-cancelar" onClick={cerrarModalAgregar} disabled={uploading}>Cancelar</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal Confirmar Eliminación */}
            {modalEliminar && (
                <div className="modal-overlay" onClick={cerrarModalEliminar}>
                    <div className="modal-content modal-content-small" onClick={(e) => e.stopPropagation()}>
                        <h3 className="modal-title">Eliminar imagen</h3>
                        <p className="modal-message">¿Estás seguro de que querés eliminar esta imagen?</p>
                        <div className="modal-actions">
                            <button className="modal-btn modal-btn-eliminar" onClick={confirmarEliminar}>Eliminar</button>
                            <button className="modal-btn modal-btn-cancelar" onClick={cerrarModalEliminar}>Cancelar</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Mensaje de éxito */}
            {mensajeExito && (
                <div className="mensaje-exito-toast">
                    {mensajeExito}
                </div>
            )}

            {/* Lightbox */}
            {lightboxImg && (
                <div className="servicio-lightbox" onClick={() => setLightboxImg(null)}>
                    <div className="servicio-lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="servicio-lightbox-close" onClick={() => setLightboxImg(null)}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                        <img src={lightboxImg} alt="Vista ampliada" className="servicio-lightbox-img" />
                    </div>
                </div>
            )}
            {/* RESEÑAS */}
<section className="resenias-section">

    <div className="resenias-header">

        <h2>Reseñas de Clientes</h2>

        <div className="resenias-promedio">

            ⭐ {
                resenias.length > 0
                    ? (
                        resenias.reduce(
                            (acc, r) => acc + r.puntaje,
                            0
                        ) / resenias.length
                    ).toFixed(1)
                    : "0.0"
            } / 5.0

        </div>

    </div>

    {
        resenias.length > 0 ? (

            <div className="resenias-list">

                {
                    resenias.map((resenia) => (

                        <div
                            key={resenia._id}
                            className="resenia-card"
                        >

                            <div className="resenia-top">

                                <div className="resenia-avatar">

                                    {
                                        resenia.usuarioNombre
                                            ? resenia.usuarioNombre
                                                .charAt(0)
                                                .toUpperCase()
                                            : "U"
                                    }

                                </div>

                                <div className="resenia-info">

                                    <h4>

                                        {
                                            resenia.usuarioNombre ||
                                            "Cliente"
                                        }

                                    </h4>

                                    <div className="resenia-stars">

                                        {
                                            [...Array(
                                                resenia.puntaje
                                            )].map((_, i) => (
                                                <span
                                                    key={i}
                                                >
                                                    ★
                                                </span>
                                            ))
                                        }

                                    </div>

                                </div>

                                <span className="resenia-fecha">

                                    {
                                        new Date(
                                            resenia.fechaCreacion
                                        ).toLocaleDateString()
                                    }

                                </span>

                            </div>

                            <p className="resenia-descripcion">

                                "{resenia.descripcion}"

                            </p>

                            {
                                resenia.fotos &&
                                resenia.fotos.length > 0 && (

                                    <div className="resenia-fotos">

                                        {
                                            resenia.fotos.map(
                                                (
                                                    foto,
                                                    index
                                                ) => (

                                                    <img
                                                        key={index}
                                                        src={foto.data}
                                                        alt=""
                                                        className="resenia-foto"
                                                        onClick={() =>
                                                            setLightboxImg(
                                                                foto.data
                                                            )
                                                        }
                                                    />

                                                )
                                            )
                                        }

                                    </div>

                                )
                            }

                        </div>

                    ))
                }

            </div>

        ) : (

            <div className="resenias-vacias">

                Este trabajador todavía no tiene reseñas.

            </div>

        )
    }

</section>
        </div>

    );
}