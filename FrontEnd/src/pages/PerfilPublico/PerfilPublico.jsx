import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { obtenerTrabajadorPorId } from '../../Services/trabajadorService';
import { obtenerServiciosPorTrabajador } from '../../Services/servicioService';
import { toast } from 'react-toastify';
import '../TrabajadorProfile/trabajadorProfile.css'; 

export default function PerfilPublico() {
  const { id } = useParams(); 
  const [trabajador, setTrabajador] = useState(null);
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);
        
        const datosTrabajador = await obtenerTrabajadorPorId(id);
        setTrabajador(datosTrabajador);

        
        const listaServicios = await obtenerServiciosPorTrabajador(id);
        setServicios(listaServicios);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar el perfil");
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, [id]);

  if (loading) return <div className="profile-container"><p style={{textAlign: 'center', paddingTop: '50px'}}>Cargando perfil...</p></div>;
  if (!trabajador) return <div className="profile-container"><p style={{textAlign: 'center', paddingTop: '50px'}}>Trabajador no encontrado</p></div>;

  return (
    <div className="profile-container">
      <header className="profile-header">
        <Link to="/home" style={{ color: 'white', textDecoration: 'none', position: 'absolute', left: '20px', top: '20px' }}>
          ← Volver al inicio
        </Link>
        <div className="profile-info">
          <div className="avatar-placeholder"></div>
          <h2>{trabajador.nombre} {trabajador.apellido}</h2>
          <p className="trabajador-badge-oficio">
            {trabajador.oficio.charAt(0).toUpperCase() + trabajador.oficio.slice(1)}
          </p>
          <p style={{ marginTop: '10px', fontSize: '0.9rem', opacity: 0.9 }}>{trabajador.email}</p>
        </div>
      </header>

      <main className="profile-content">
        <section className="my-services">
          <h3 style={{ marginBottom: '20px' }}>Servicios que ofrece</h3>
          
          <div className="services-grid" style={{ display: 'grid', gap: '15px' }}>
            {servicios.length > 0 ? (
              servicios.map((servicio) => (
                <div key={servicio._id} className="service-card" style={{ borderLeft: '5px solid #1e63d8' }}>
                  <h4 style={{ color: '#1e293b', marginBottom: '8px' }}>
                    {servicio.titulo.charAt(0).toUpperCase() + servicio.titulo.slice(1)}
                  </h4>
                  <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{servicio.descripcion}</p>
                  
                  {/*ACA METER BOTON DE CONTRATO EN OTRO SPRINT??? */}
                  
                </div>
              ))
            ) : (
              <p style={{ color: '#94a3b8', textAlign: 'center' }}>Este profesional aún no tiene servicios publicados.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}