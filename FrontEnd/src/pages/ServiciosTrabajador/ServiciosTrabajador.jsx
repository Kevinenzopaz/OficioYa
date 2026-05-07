import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { obtenerServiciosPorTrabajador } from "../../Services/servicioService";
//rehusar diseño del home
import "../Home/home.css"; 

export default function ServiciosTrabajador() {
    
    const { id } = useParams(); 
    const [servicios, setServicios] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cargarServicios = async () => {
            try {
                const data = await obtenerServiciosPorTrabajador(id);
                setServicios(data);
            } catch (error) {
                console.error("Error al obtener los servicios:", error);
            } finally {
                setLoading(false);
            }
        };
        cargarServicios();
    }, [id]);

    return (
        <div className="home-container">
            <Link to="/trabajadorProfile" style={{ color: '#0056b3', textDecoration: 'none', marginBottom: '20px', display: 'inline-block' }}>
                ← Volver al perfil
            </Link>
            
            <h1 className="home-title">Servicios Ofrecidos</h1>
            
            {loading ? (
                <p style={{ textAlign: 'center' }}>Cargando servicios...</p>
            ) : servicios.length > 0 ? (
                <div className="services-grid">
                    {servicios.map((servicio) => (
                        <div key={servicio._id} className="service-card">
                            <h3 className="service-title">{servicio.titulo.charAt(0).toUpperCase() + servicio.titulo.slice(1)}</h3>
                            <p className="service-description">
                                {servicio.descripcion || 'Sin descripción detallada.'}
                            </p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="no-services">
                    <p>Este trabajador aún no ha publicado servicios.</p>
                </div>
            )}
        </div>
    );
}