import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { obtenerTrabajadores } from "../../Services/trabajadorService";
import "./buscarOficio.css";

export default function BuscarOficio() {
    const [searchParams] = useSearchParams();
    const oficioName = searchParams.get("oficio") || "";
    const navigate = useNavigate();

    const [trabajadores, setTrabajadores] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTrabajadores = async () => {
            try {
                setLoading(true);
                const allTrabajadores = await obtenerTrabajadores();
                const filtered = allTrabajadores.filter(
                    (t) => t.oficios && t.oficios.some(o => o.toLowerCase() === oficioName.toLowerCase())
                );
                setTrabajadores(filtered);
            } catch (error) {
                console.error("Error al obtener trabajadores:", error);
            } finally {
                setLoading(false);
            }
        };

        if (oficioName) {
            fetchTrabajadores();
        } else {
            setLoading(false);
        }
    }, [oficioName]);

    return (
        <div className="buscar-oficio-container">
            <div className="buscar-oficio-banner">
                <div className="banner-top-bar">
                    <button className="back-button" onClick={() => navigate(-1)}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12"></line>
                            <polyline points="12 19 5 12 12 5"></polyline>
                        </svg>
                    </button>
                </div>
                <h1 className="banner-title">
                    {oficioName ? oficioName.charAt(0).toUpperCase() + oficioName.slice(1) : "Trabajadores"}
                </h1>
            </div>

            <div className="trabajadores-list-container">
                {loading ? (
                    <p className="loading-text">Cargando profesionales...</p>
                ) : trabajadores.length > 0 ? (
                    <ul className="trabajadores-list">
                        {trabajadores.map((trabajador) => {
                            return (
                                <li key={trabajador._id} className="trabajador-list-item" onClick={() => navigate(`/perfil-publico/${trabajador._id}`)}>
                                    <div className="trabajador-avatar">
                                        {trabajador.fotoPerfil ? (
                                            <img 
                                                src={trabajador.fotoPerfil} 
                                                alt={`Foto de ${trabajador.nombre}`} 
                                                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%', border: '2px solid #3b82f6' }}
                                            />
                                        ) : (
                                            <div className="avatar-placeholder" style={{ border: '2px solid #3b82f6', borderRadius: '50%' }}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                                    <circle cx="12" cy="7" r="4"></circle>
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                    <div className="trabajador-info">
                                        <h3 className="trabajador-name" style={{ margin: 0, fontSize: "1.1rem" }}>
                                            {trabajador.nombre} {trabajador.apellido}
                                        </h3>
                                    </div>
                                    <div className="trabajador-action" style={{ color: '#3b82f6', fontWeight: '600', fontSize: '0.95rem' }}>
                                        Perfil &gt;
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                ) : (
                    <p className="no-results-text">No se encontraron trabajadores para este oficio.</p>
                )}
            </div>
        </div>
    );
}
