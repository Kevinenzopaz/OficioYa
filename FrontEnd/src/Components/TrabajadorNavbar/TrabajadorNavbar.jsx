import React, { useContext, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { UserContext } from '../../context/trabajadorContext'
import './trabajadorNavbar.css'

export default function TrabajadorNavbar() {
  const { contextData, setContextData } = useContext(UserContext)
  const [showModal, setShowModal] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const isTrabajador = contextData && Object.keys(contextData).length > 0
  const hideBackButton = location.pathname === '/home' || location.pathname === '/' || location.pathname.startsWith('/trabajadorProfile')
  const isAuthPage = location.pathname === '/' || location.pathname === '/login'

  if (isAuthPage) return null

  const handleLogoutConfirm = () => {
    localStorage.removeItem('token')
    if (setContextData) setContextData({})
    setShowModal(false)
    navigate('/login')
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
            {isTrabajador && (
              <li className="trabajador-nav-item">
                <Link to="/trabajadorProfile" className="nav-link-btn" aria-label="Mi Perfil">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span className="nav-text">Mi Perfil</span>
                </Link>
              </li>
            )}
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
