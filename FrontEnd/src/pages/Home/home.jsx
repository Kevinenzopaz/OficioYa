import { obtenerServicios } from "../../Services/servicioService.js";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./home.css";

export default function Home() {

    const [servicios, setServicios] = useState([]);

    useEffect(() => {
        const cargarServicios = async () => {
            try {
                const data = await obtenerServicios();
                setServicios(data);
                console.log("Datos recibidos de la API:", data);
            } catch (error) {
                console.error("Error al obtener los datos:", error);
            }
        };
        cargarServicios();
    }, []);

    return (
        <div className="home-container">
            <h1 className="home-title">Servicios Disponibles</h1>
            
            <div className="services-grid">
                {servicios.map((servicio) => (
                    <div key={servicio._id} className="service-card">
                        <h3 className="service-title">
                            {servicio.titulo.charAt(0).toUpperCase() + servicio.titulo.slice(1)}
                        </h3>
                        <p className="service-description">
                            {servicio.descripcion || 'Sin descripción detallada.'}
                        </p>

                        {servicio.trabajador && (
                            <Link 
                                to={`/perfil-publico/${servicio.trabajadorId}`} 
                                style={{ textDecoration: 'none', color: 'inherit', marginTop: 'auto' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '15px', padding: '10px', backgroundColor: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                    
                                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#cbd5e1' }}></div>
                                    
                                    <div>
                                        <p style={{ margin: 0, fontWeight: 'bold', fontSize: '0.9rem', color: '#1e293b' }}>
                                            {servicio.trabajador.nombre} {servicio.trabajador.apellido}
                                        </p>
                                        <p style={{ margin: 0, fontSize: '0.8rem', color: '#64748b' }}>
                                            {servicio.trabajador.oficio.charAt(0).toUpperCase() + servicio.trabajador.oficio.slice(1)}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        )}
                    </div>
                ))}
            </div>
            
            {servicios.length === 0 && (
                <p className="no-services">No hay servicios disponibles por el momento.</p>
            )}
        </div>
    );
} 