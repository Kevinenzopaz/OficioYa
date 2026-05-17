import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { obtenerTrabajadorPorId } from '../../Services/trabajadorService';
import { toast } from 'react-toastify';
import './PerfilPublico.css';

export default function PerfilPublico() {
  const { id } = useParams();
  const [trabajador, setTrabajador] = useState(null);
  const [oficios, setOficios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);

        const datosTrabajador = await obtenerTrabajadorPorId(id);
        setTrabajador(datosTrabajador);

        setOficios(datosTrabajador.oficios);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar el perfil");
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, [id]);

  if (loading) return <div className="public-profile-container"><p style={{ textAlign: 'center', paddingTop: '50px' }}>Cargando perfil...</p></div>;
  if (!trabajador) return <div className="public-profile-container"><p style={{ textAlign: 'center', paddingTop: '50px' }}>Trabajador no encontrado</p></div>;

  return (
    <div className="public-profile-container">
      <div className="public-profile-content-wrapper">

        <div className="public-profile-header-card">
          <div className="header-card-blue-bg">
            <Link to={-1} onClick={(e) => { e.preventDefault(); window.history.back(); }} className="back-button">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
            </Link>
          </div>

          <div className="header-card-white-content">
            <div className="public-profile-avatar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>

            <div className="public-profile-info-text">
              <h2 className="public-profile-name">{trabajador.nombre} {trabajador.apellido}</h2>
              <span className="public-profile-badge">
                {trabajador.email}
              </span>
            </div>

            {/* <button className="public-profile-action-btn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
              </svg>
              Contactar
            </button> */}
          </div>
        </div>

        <section className="public-profile-services-section">
          <h3 className="services-title">Oficios que ofrece</h3>

          <div className="public-services-grid">
            {oficios.length > 0 ? (
              oficios.map((oficio) => (
                <Link key={oficio} to={`/trabajador/${id}/servicios/${oficio}`} className="public-service-card" style={{ textDecoration: 'none' }}>
                  <div>
                    <h4 className="public-service-title">
                      {oficio.charAt(0).toUpperCase() + oficio.slice(1)}
                    </h4>
                  </div>
                  <div className="service-arrow">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </Link>
              ))
            ) : (
              <p style={{ color: '#64748b' }}>El trabajador no posee oficios actualmente</p>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}