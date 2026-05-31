import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './UserDesktopProfile.css';
import '../PerfilPublico/PerfilPublico.css';
import { getUsuario, setPhoto, actualizarUsuario } from '../../Services/usuarioService';
import { obtenerMisSolicitudes } from '../../Services/contratoService';
import { toast } from 'react-toastify';

export default function UserDesktopProfile() {

  const [usuario, setUsuario] = useState(null);
  const [contratos, setContratos] = useState({ pendientes: [], aceptados: [], rechazados: [] });
  const [activeTab, setActiveTab] = useState('pendientes');
  const [showEditModal, setShowEditModal] = useState(false);

  const [editFormData, setEditFormData] = useState({
    nombre: '',
    apellido: '',
    email: ''
  });

  // ── Cargar datos al montar ──────────────────────────────────────────────
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const data = await getUsuario();
        setUsuario(data);
        setEditFormData({
          nombre: data.nombre || '',
          apellido: data.apellido || '',
          email: data.email || ''
        });
      } catch (error) {
        console.error('Error al obtener los datos del usuario', error);
      }
    };

    const cargarContratos = async () => {
      try {
        const todas = await obtenerMisSolicitudes();
        setContratos({
          pendientes: todas.filter(c => c.estado === 'pendiente'),
          aceptados: todas.filter(c => c.estado === 'aceptado'),
          rechazados: todas.filter(c => c.estado === 'rechazado'),
        });
      } catch (error) {
        console.error('Error al obtener contratos', error);
      }
    };

    cargarDatos();
    cargarContratos();
  }, []);

  // ── Cambiar foto ────────────────────────────────────────────────────────
  const handlePhoto = async (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    try {
      await setPhoto(archivo);
      const actualizado = await getUsuario();
      setUsuario(actualizado);
      toast.success('Foto actualizada');
    } catch (error) {
      console.error(error);
      toast.error('Error al actualizar la foto');
    }
  };

  // ── Editar perfil ───────────────────────────────────────────────────────
  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editFormData.email)) {
      toast.error('Formato de email incorrecto');
      return;
    }
    try {
      await actualizarUsuario(editFormData);
      const actualizado = await getUsuario();
      setUsuario(actualizado);
      toast.success('Datos actualizados correctamente');
      setShowEditModal(false);
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al actualizar los datos');
    }
  };

  const handleCancelEdit = () => {
    setEditFormData({
      nombre: usuario?.nombre || '',
      apellido: usuario?.apellido || '',
      email: usuario?.email || ''
    });
    setShowEditModal(false);
  };

  // ── Helpers ─────────────────────────────────────────────────────────────
  const formatFecha = (fecha) => {
    if (!fecha) return '—';
    return new Date(fecha).toLocaleDateString('es-AR', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  const estadoBadgeClass = (estado) => {
    switch (estado) {
      case 'aceptado': return 'badge-aceptado';
      case 'rechazado': return 'badge-rechazado';
      default: return 'badge-pendiente';
    }
  };

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="public-profile-container">
      <div className="public-profile-content-wrapper">

        {/* ── HEADER (igual que trabajador) ────────────────────────── */}
        <div className="public-profile-header-card">

          {/* Banda azul con flecha atrás */}
          <div className="header-card-blue-bg">
            <Link to={-1} onClick={(e) => { e.preventDefault(); window.history.back(); }} className="back-button">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </Link>
          </div>

          {/* Contenido blanco */}
          <div className="header-card-white-content">

            {/* Avatar */}
            <div
              className="public-profile-avatar"
            >
              {usuario?.fotoPerfil ? (
                <img
                  src={usuario.fotoPerfil}
                  alt="Foto de perfil"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                />
              ) : (
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none"
                  stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              )}
              {/* Label con botón para cambiar foto */}
              <label
                htmlFor="upload-photo-desktop"
                style={{
                  position: 'absolute', bottom: '0', right: '0',
                  background: '#2563eb', color: 'white',
                  borderRadius: '50%', padding: '6px',
                  cursor: 'pointer', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', border: '3px solid white',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
                title="Cambiar foto"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9"></path>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                </svg>
              </label>
              <input
                id="upload-photo-desktop"
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handlePhoto}
              />
            </div>

            {/* Nombre y email */}
            <div className="public-profile-info-text">
              <h2 className="public-profile-name">{usuario?.nombre} {usuario?.apellido}</h2>
              <span className="public-profile-badge">{usuario?.email}</span>
            </div>

            {/* Botón editar */}
            <button className="public-profile-action-btn" onClick={() => setShowEditModal(true)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              Editar Perfil
            </button>

          </div>
        </div>

        {/* ── CONTRATOS (ancho completo) ────────────────────────────────────── */}
        <div className="white-card">
          <div className="card-header">
            <h2>Gestión de Contratos</h2>
          </div>

          <nav className="contracts-tabs">
            {[
              { id: 'pendientes', label: 'Pendientes' },
              { id: 'aceptados', label: 'Aceptados' },
              { id: 'rechazados', label: 'Rechazados' }
            ].map(tab => (
              <button
                key={tab.id}
                className={activeTab === tab.id ? 'active' : ''}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                {contratos[tab.id].length > 0 && (
                  <span className="tab-count">{contratos[tab.id].length}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="contracts-list">
            {contratos[activeTab].length > 0 ? (
              contratos[activeTab].map(contrato => (
                <Link
                  key={contrato._id}
                  to={`/gestion-contrato/${contrato._id}`}
                  className="contract-item-card"
                >
                  <div className="contract-info">
                    {contrato.servicioTitulo && (
                      <span className="contract-category">{contrato.servicioTitulo}</span>
                    )}
                    <h3>{contrato.titulo}</h3>
                    <div className="pro-info">
                      <span>{formatFecha(contrato.fechaCreacion)}</span>
                    </div>
                  </div>
                  <div className="contract-status-area">
                    <span className="btn-view-contract">Ver Contrato</span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="empty-state">No hay contratos {activeTab}.</div>
            )}
          </div>
        </div>

        {/* ── MODAL EDITAR PERFIL ──────────────────────────────────────────── */}
        {showEditModal && (
          <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h2>Editar Perfil</h2>

              <form className="service-form" onSubmit={handleEditSubmit} noValidate>

                <label>Nombre</label>
                <input
                  type="text"
                  name="nombre"
                  value={editFormData.nombre}
                  onChange={handleEditChange}
                  placeholder="Ingresá tu nombre"
                />

                <label>Apellido</label>
                <input
                  type="text"
                  name="apellido"
                  value={editFormData.apellido}
                  onChange={handleEditChange}
                  placeholder="Ingresá tu apellido"
                />

                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={editFormData.email}
                  onChange={handleEditChange}
                  placeholder="Ingresá tu email"
                />

                <div className="modal-actions">
                  <button type="button" className="btn-cancel" onClick={handleCancelEdit}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn-submit">
                    Guardar
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}