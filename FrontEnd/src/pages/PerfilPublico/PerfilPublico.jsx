import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { obtenerTrabajadorPorId } from '../../Services/trabajadorService';
import getOficios from '../../Services/oficioService';
import { toast } from 'react-toastify';
import './PerfilPublico.css';

export default function PerfilPublico() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trabajador, setTrabajador] = useState(null);
  const [oficios, setOficios] = useState([]);
  const [allOficios, setAllOficios] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('id');
  const esUsuario = userId !== null && userId !== undefined;
  
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        setLoading(true);

        const datosTrabajador = await obtenerTrabajadorPorId(id);
        setTrabajador(datosTrabajador);

        setOficios(datosTrabajador.oficios);

        const listaOficios = await getOficios();
        setAllOficios(listaOficios);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar el perfil");
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, [id]);

  const getOficioImg = (titulo) => {
    const found = allOficios.find(o => o.titulo.toLowerCase() === titulo.toLowerCase());
    return found?.imagenUrl || '';
  };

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
              {trabajador.fotoPerfil ? (
                <img
                  src={trabajador.fotoPerfil}
                  alt="Foto de perfil"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                />
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              )}
            </div>

            <div className="public-profile-info-text">
              <h2 className="public-profile-name">{trabajador.nombre} {trabajador.apellido}</h2>
              <span className="public-profile-badge">
                {trabajador.email}
              </span>
            </div>

            {esUsuario && (
              <button 
                className="public-profile-action-btn"
                onClick={() => navigate(`/contratar/${id}`, { state: { oficio: oficios[0] || 'Servicio General' } })}
                style={{ background: '#2563eb', color: 'white', border: 'none' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <polyline points="10 9 9 9 8 9"></polyline>
                </svg>
                Contratar
              </button>
            )}
          </div>
        </div>

        <section className="public-profile-services-section">
          <h3 className="services-title">Oficios que ofrece</h3>

          <div className="public-services-grid">
            {oficios.length > 0 ? (
              oficios.map((oficio) => {
                const img = getOficioImg(oficio);
                return (
                  <Link
                    key={oficio}
                    to={`/trabajador/${id}/servicios/${oficio}`}
                    className="public-service-card"
                    style={img ? {
                      backgroundImage: `linear-gradient(135deg, rgba(10, 37, 80, 0.85) 0%, rgba(20, 80, 160, 0.6) 100%), url("${img}")`,
                      textDecoration: 'none'
                    } : { textDecoration: 'none' }}
                  >
                    <div className="public-service-card-content">
                      <h4 className="public-service-title">
                        {oficio.charAt(0).toUpperCase() + oficio.slice(1)}
                      </h4>
                      <div className="service-arrow">
                        <small style={{ fontWeight: 'bold' }}>Ver servicios activos <span>→</span></small>
                      </div>
                    </div>
                  </Link>
                );
              })
            ) : (
              <p style={{ color: '#64748b' }}>El trabajador no posee oficios actualmente</p>
            )}
          </div>
        </section>

      </div>
    </div>
  );
}