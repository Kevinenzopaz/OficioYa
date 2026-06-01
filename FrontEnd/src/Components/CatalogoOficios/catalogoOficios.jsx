import { getOficios } from "../../Services/oficioService.js";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./catalogoOficios.css";

const DefaultIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
    </svg>
);

export default function CatalogoOficios({ searchTerm = "" }) {
    const [oficios, setOficios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showAll, setShowAll] = useState(false);

    const [itemsLimit, setItemsLimit] = useState(() => {
        if (window.innerWidth > 1050) return 8;
        if (window.innerWidth > 815) return 6;
        return 4;
    });

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 1050) setItemsLimit(8);
            else if (window.innerWidth > 815) setItemsLimit(6);
            else setItemsLimit(4);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const cargarOficios = async () => {
            try {
                setLoading(true);
                const data = await getOficios();
                setOficios(data);
            } catch (err) {
                console.error("Error al obtener los oficios:", err);
                setError("No se pudieron cargar los oficios.");
            } finally {
                setLoading(false);
            }
        };
        cargarOficios();
    }, []);

    if (loading) {
        return (
            <div className="catalogo-loading">
                <div className="catalogo-spinner"></div>
                <p>Cargando oficios...</p>
            </div>
        );
    }

    if (error) {
        return <div className="catalogo-error">{error}</div>;
    }

    const filteredOficios = searchTerm
        ? oficios.filter(o => o.titulo.toLowerCase().includes(searchTerm.toLowerCase()))
        : oficios;

    const oficiosToShow = showAll ? filteredOficios : filteredOficios.slice(0, itemsLimit);

    return (
        <div className="catalogo-wrapper">
            <div className="catalogo-header">
                <span className="expertise-subtitle">Nuestros oficios</span>
                <h2 className="expertise-title">Explora todos los oficios</h2>
            </div>

            <div className="catalogoContainer">
                {oficiosToShow.length > 0 ? (
                    oficiosToShow.map((oficio) => (
                        <Link
                            key={oficio._id}
                            to={`/buscar?oficio=${oficio.titulo}`}
                            className="oficioCard"
                            style={oficio.imagenUrl ? {
                                backgroundImage: `linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.4) 60%, rgba(15, 23, 42, 0.1) 100%), url("${oficio.imagenUrl}")`
                            } : {}}
                        >
                            <div className="oficioCard-content">
                                <h3 className="oficioTitle">
                                    {oficio.titulo.charAt(0).toUpperCase() + oficio.titulo.slice(1)}
                                </h3>
                                <span className="oficioCard-arrow">Explorar <span>→</span></span>
                            </div>
                        </Link>
                    ))
                ) : (
                    <p style={{ color: "#1a2b3c", textAlign: "center", gridColumn: "1 / -1", padding: "2rem" }}>
                        No se encontraron oficios que coincidan con tu búsqueda.
                    </p>
                )}
            </div>

            {!showAll && filteredOficios.length > itemsLimit && (
                <div className="view-all-container">
                    <button className="view-all-btn" onClick={() => setShowAll(true)}>
                        Ver todos los oficios <span>→</span>
                    </button>
                </div>
            )}
            {showAll && filteredOficios.length > itemsLimit && (
                <div className="view-all-container">
                    <button className="view-all-btn" onClick={() => setShowAll(false)}>
                        Ver menos oficios<span style={{ transform: 'none' }}>↑</span>
                    </button>
                </div>
            )}
        </div>
    );
}