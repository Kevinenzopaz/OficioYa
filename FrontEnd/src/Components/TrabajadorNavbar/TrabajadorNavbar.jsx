import React, { useContext, useState, useRef, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { UserContext } from '../../context/trabajadorContext'
import { obtenerMisContratos, obtenerMisSolicitudes } from '../../Services/contratoService'
import './trabajadorNavbar.css'

export default function TrabajadorNavbar() {
  const { contextData, setContextData } = useContext(UserContext)
  const [showModal, setShowModal] = useState(false)
  
  const [showContratos, setShowContratos] = useState(false)
  const [contratos, setContratos] = useState([])
  const [loadingContratos, setLoadingContratos] = useState(false)
  const dropdownRef = useRef(null)

  const navigate = useNavigate()
  const location = useLocation()

  const rolActivo = contextData?.rol; 
  const isTrabajador = rolActivo === 'trabajador';
  const isUsuario = rolActivo === 'usuario';
  const isLoggedIn = isTrabajador || isUsuario;

  const hideBackButton = location.pathname === '/home' || location.pathname === '/' || location.pathname.startsWith('/trabajadorProfile') || location.pathname.startsWith('/userProfile');
  const isAuthPage = location.pathname === '/' || location.pathname === '/login';

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowContratos(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (isAuthPage) return null

  const handleLogoutConfirm = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('id');
    localStorage.removeItem('userContext');
    setContextData({}); 
    setShowModal(false);
    navigate('/login');
  }

  const handleToggleContratos = async () => {
    setShowContratos(!showContratos);
    if (!showContratos) {
      try {
        setLoadingContratos(true);
        const data = isTrabajador ? await obtenerMisContratos() : await obtenerMisSolicitudes();
        setContratos(data);
      } catch (error) {
        console.error("Error al cargar contratos", error);
      } finally {
        setLoadingContratos(false);
      }
    }
  }

  const formatearFecha = (fechaString) => {
    const fecha = new Date(fechaString);
    return fecha.toLocaleDateString('es-AR', { day: '2-digit', month: 'short', hour: '2-digit', minute:'2-digit' });
  }

  return (
    <>
      <nav className="trabajador-navbar">
        <div className="trabajador-navbar-inner">
          {hideBackButton ? (
            <div />
          ) : (
            <button className="nav-link-btn back-btn" onClick={() => navigate(-1)} aria-label="Volver">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span className="nav-text">Volver</span>
            </button>
          )}
          <ul className="trabajador-nav-list">
            <li className="trabajador-nav-item">
              <Link to="/home" className="nav-link-btn" aria-label="Inicio">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                <span className="nav-text">Inicio</span>
              </Link>
            </li>
            
            {isLoggedIn && (
                <li className="trabajador-nav-item nav-item-relative" ref={dropdownRef}>
                  <button className="nav-link-btn" onClick={handleToggleContratos} aria-label="Contratos">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                    <span className="nav-text">{isTrabajador ? 'Contratos' : 'Solicitudes'}</span>
                  </button>

                  {showContratos && (
                    <div className="contratos-dropdown">
                      <div className="dropdown-header">{isTrabajador ? "Solicitudes Recibidas" : "Mis Solicitudes Enviadas"}</div>
                      {loadingContratos ? (
                        <div className="empty-contratos">Cargando...</div>
                      ) : contratos.length > 0 ? (
                        <ul className="contratos-list">
                          {contratos.map(contrato => (
                            <li 
                              key={contrato._id} 
                              className="contrato-item"              
                              onClick={() => {
                                setShowContratos(false);
                                navigate(`/gestion-contrato/${contrato._id}`); 
                              }}
                            >
                              <h4 className="contrato-titulo">{contrato.titulo}</h4>
                              <span className="contrato-fecha">{formatearFecha(contrato.fechaCreacion)}</span>
                              <span className={`contrato-estado estado-${contrato.estado}`}>
                                {contrato.estado}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="empty-contratos">No tienes {isTrabajador ? 'contratos pendientes' : 'solicitudes enviadas'}.</div>
                      )}
                    </div>
                  )}
                </li>
            )}
            
            {isTrabajador ? (
                <li className="trabajador-nav-item">
                  <Link to="/trabajadorProfile" className="nav-link-btn" aria-label="Mi Perfil">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="nav-text">Mi Perfil</span>
                  </Link>
                </li>
            ) : isUsuario ? (
                <li className="trabajador-nav-item">
                  <Link to="/userProfile" className="nav-link-btn" aria-label="Mi Perfil">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                    <span className="nav-text">Mi Perfil</span>
                  </Link>
                </li>
            ) : null}

            {isLoggedIn && (
                <li className="trabajador-nav-item">
                  <button className="nav-link-btn logout-btn" onClick={() => setShowModal(true)} aria-label="Cerrar sesión">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                      <polyline points="16 17 21 12 16 7" />
                      <line x1="21" x2="9" y1="12" y2="12" />
                    </svg>
                    <span className="nav-text">Salir</span>
                  </button>
                </li>
            )}
          </ul>
        </div>
      </nav>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <p className="modal-text">¿Seguro que querés cerrar sesión?</p>
            <div className="modal-actions">
              <button className="btn cancel" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="btn confirm" onClick={handleLogoutConfirm}>Cerrar sesión</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}