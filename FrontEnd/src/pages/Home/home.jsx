import { obtenerServicios } from "../../Services/servicioService.js";
import { useState, useEffect } from "react";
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
                        <h3 className="service-title">{servicio.titulo}</h3>
                        <p className="service-description">
                            {servicio.descripcion || 'Sin descripción detallada.'}
                        </p>
                        {servicio.precio && (
                            <span className="service-price">
                                ${servicio.precio}
                            </span>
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