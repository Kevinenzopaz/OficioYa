import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { obtenerTrabajadorPorId } from '../../Services/trabajadorService';
import getOficios from '../../Services/oficioService';
import { obtenerReseniasPorTrabajador } from '../../Services/reseniaService';
import { toast } from 'react-toastify';
import './PerfilPublico.css';

export default function PerfilPublico() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trabajador, setTrabajador] = useState(null);
  const [oficios, setOficios] = useState([]);
  const [mostrarTodosOficios, setMostrarTodosOficios] = useState(false);
  const [allOficios, setAllOficios] = useState([]);
  const [resenias, setResenias] = useState([]);
  const [mostrarTodasResenias, setMostrarTodasResenias] = useState(false);
  const [reseniasExpandidas, setReseniasExpandidas] = useState({});
  const [lightboxImg, setLightboxImg] = useState(null);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('id');

  const [itemsLimit, setItemsLimit] = useState(window.innerWidth > 950 ? 6 : 4);

  useEffect(() => {
    const handleResize = () => setItemsLimit(window.innerWidth > 950 ? 6 : 4);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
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

        const dataResenias = await obtenerReseniasPorTrabajador(id);
        setResenias(dataResenias);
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

  const reseniasOrdenadas = [...resenias].sort((a, b) => new Date(b.fechaCreacion) - new Date(a.fechaCreacion));
  const reseniasAMostrar = mostrarTodasResenias ? reseniasOrdenadas : reseniasOrdenadas.slice(0, 4);

  const oficiosAMostrar = mostrarTodosOficios ? oficios : oficios.slice(0, itemsLimit);

  const toggleResenia = (id) => {
    setReseniasExpandidas(prev => ({ ...prev, [id]: !prev[id] }));
  };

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
              oficiosAMostrar.map((oficio) => {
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

          {oficios.length > itemsLimit && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
              <button 
                onClick={() => setMostrarTodosOficios(!mostrarTodosOficios)}
                className="public-profile-action-btn"
                style={{ background: '#ffffff', color: '#1e293b', border: '1px solid #cbd5e1', padding: '0.6rem 1.5rem', fontWeight: '600' }}
              >
                {mostrarTodosOficios ? 'Ver menos' : 'Ver todos los oficios'}
              </button>
            </div>
          )}
        </section>

        <section className="perfil-publico-resenias-section">
          <div className="resenias-header-premium">
            <h3 className="services-title" style={{ margin: 0 }}>Reseñas de Clientes</h3>
            <div className="resenias-badge-promedio">
              <span className="star-icon">⭐</span>
              <span className="promedio-number">
                {resenias.length > 0 ? (resenias.reduce((acc, r) => acc + r.puntaje, 0) / resenias.length).toFixed(1) : "0.0"}
              </span>
              <span className="promedio-total">/ 5.0</span>
            </div>
          </div>

          {resenias.length > 0 ? (
            <div className="resenias-grid-premium">
              {reseniasAMostrar.map((resenia) => (
                <div 
                  key={resenia._id} 
                  className={`resenia-card-premium ${reseniasExpandidas[resenia._id] ? 'expanded' : ''}`}
                  onClick={() => toggleResenia(resenia._id)}
                >
                  <div className="resenia-top-premium">
                    <div className="resenia-avatar-premium">
                      {resenia.usuarioNombre ? resenia.usuarioNombre.charAt(0).toUpperCase() : "U"}
                    </div>
                    <div className="resenia-info-premium">
                      <h4>{resenia.usuarioNombre || "Cliente"}</h4>
                      <div className="resenia-stars-premium">
                        {[...Array(resenia.puntaje)].map((_, i) => (
                          <span key={i}>★</span>
                        ))}
                      </div>
                    </div>
                    <span className="resenia-fecha-premium">
                      {new Date(resenia.fechaCreacion).toLocaleDateString()}
                    </span>
                    <div className="resenia-expand-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"></polyline>
                      </svg>
                    </div>
                  </div>
                  <p className="resenia-descripcion-premium">
                    "{resenia.descripcion}"
                  </p>
                  {resenia.fotos && resenia.fotos.length > 0 && (
                    <div className="resenia-fotos-premium">
                      {resenia.fotos.map((foto, index) => (
                        <img
                          key={index}
                          src={foto.data}
                          alt="Reseña"
                          className="resenia-foto-item"
                          onClick={() => setLightboxImg(foto.data)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="resenias-vacias-premium">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#94a3b8', marginBottom: '1rem' }}>
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
              <p>Este trabajador todavía no tiene reseñas.</p>
            </div>
          )}

          {resenias.length > 4 && (
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
              <button 
                onClick={() => setMostrarTodasResenias(!mostrarTodasResenias)}
                className="public-profile-action-btn"
                style={{ background: '#ffffff', color: '#1e293b', border: '1px solid #cbd5e1', padding: '0.6rem 1.5rem', fontWeight: '600' }}
              >
                {mostrarTodasResenias ? 'Ver menos' : 'Ver todas las calificaciones'}
              </button>
            </div>
          )}
        </section>

      </div>

      {lightboxImg && (
        <div className="perfil-lightbox" onClick={() => setLightboxImg(null)}>
          <div className="perfil-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="perfil-lightbox-close" onClick={() => setLightboxImg(null)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <img src={lightboxImg} alt="Vista ampliada" className="perfil-lightbox-img" />
          </div>
        </div>
      )}

    </div>
  );
}