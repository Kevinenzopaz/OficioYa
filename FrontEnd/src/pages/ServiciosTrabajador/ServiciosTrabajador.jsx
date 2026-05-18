import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { obtenerServiciosPorTrabajador } from "../../Services/servicioService";
import "./ServiciosTrabajador.css";

export default function ServiciosTrabajador() {

    const { id, oficio } = useParams();
    const navigate = useNavigate();
    const [servicios, setServicios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [expandedCardId, setExpandedCardId] = useState(null);

    useEffect(() => {
        const cargarServicios = async () => {
            try {
                const data = await obtenerServiciosPorTrabajador(id);
                const serviciosDelOficio = data.filter(s => s.oficio === oficio);
                setServicios(serviciosDelOficio);
            } catch (error) {
                console.error("Error al obtener los servicios:", error);
            } finally {
                setLoading(false);
            }
        };
        cargarServicios();
    }, [id, oficio]);

    return (
        <div className="servicios-trabajador-container">
            <div className="servicios-banner">
                <div className="banner-top-bar">
                    <button
                        onClick={() => navigate(-1)}
                        className="back-button"
                    >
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
                                <li
                                    key={servicio._id}
                                    className={`servicio-list-item ${isExpanded ? 'expanded' : ''}`}
                                    onClick={() => setExpandedCardId(isExpanded ? null : servicio._id)}
                                >
                                    <div className="servicio-item-header">
                                        <h3 className="servicio-item-title">
                                            {servicio.titulo.charAt(0).toUpperCase() + servicio.titulo.slice(1)}
                                        </h3>
                                        <div className="servicio-expand-icon">
                                            <svg
                                                width="18"
                                                height="18"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                style={{
                                                    transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                                                    transition: 'transform 0.3s ease'
                                                }}
                                            >
                                                <polyline points="6 9 12 15 18 9"></polyline>
                                            </svg>
                                        </div>
                                    </div>
                                    <p className={`servicio-item-desc ${isExpanded ? 'show' : ''}`}>
                                        {servicio.descripcion || 'Sin descripción detallada.'}
                                    </p>
                                    <span className="servicio-read-more">
                                        {isExpanded ? 'Leer menos ↑' : 'Leer más ↓'}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <p className="servicios-empty">El trabajador no tiene servicios disponibles.</p>
                )}
            </div>
        </div>
    );
}