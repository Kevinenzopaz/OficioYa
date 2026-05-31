import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './userMobileProfile.css';
import '../PerfilPublico/PerfilPublico.css';
import { getUsuario, setPhoto, actualizarUsuario } from '../../Services/usuarioService';
import { obtenerMisSolicitudes } from '../../Services/contratoService';
import { toast } from 'react-toastify';

export default function UserMobileProfile() {

  const [usuario, setUsuario] = useState(null);
  const [contratos, setContratos] = useState({ pendientes: [], aceptados: [], rechazados: [] });
  const [activeTab, setActiveTab] = useState('pendientes');
  const [openEdit, setOpenEdit] = useState(false);
  const [openPassword, setOpenPassword] = useState(false);

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: ''
  });

  // ── Cargar datos ────────────────────────────────────────────────────────
  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const data = await getUsuario();
        setUsuario(data);
        setFormData({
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

  // ── Guardar cambios de perfil ───────────────────────────────────────────
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Formato de email incorrecto');
      return;
    }
    try {
      await actualizarUsuario(formData);
      const actualizado = await getUsuario();
      setUsuario(actualizado);
      toast.success('Datos actualizados correctamente');
      setOpenEdit(false);
    } catch (error) {
      console.error(error);
      toast.error(error.message || 'Error al actualizar los datos');
    }
  };

  // ── Helpers ─────────────────────────────────────────────────────────────
  const formatFecha = (fecha) => {
    if (!fecha) return '—';
    return new Date(fecha).toLocaleDateString('es-AR', {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  const tabs = [
    { id: 'pendientes', label: 'Pendientes' },
    { id: 'aceptados', label: 'Aceptados' },
    { id: 'rechazados', label: 'Rechazados' }
  ];

  // ── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="public-profile-container">
      <div className="public-profile-content-wrapper">

        {/* ── HEADER ──────────────────────────────────────────────────────── */}
        <div className="public-profile-header-card" style={{ marginBottom: '1.5rem' }}>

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
                htmlFor="upload-photo-mobile"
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
                id="upload-photo-mobile"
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
            <button className="public-profile-action-btn" onClick={() => setOpenEdit(true)}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              Editar Perfil
            </button>

          </div>
        </div>

        {/* ── MODAL EDITAR ──────────────────────────────────────────────── */}
        {openEdit && (
          <div className="edit-modal" onClick={() => setOpenEdit(false)}>
            <div className="edit-modal-content" onClick={(e) => e.stopPropagation()}>
              <h3>Editar Perfil</h3>
              <form className="edit-form" onSubmit={handleEditSubmit}>

                <div className="form-group">
                  <label>Nombre</label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Apellido</label>
                  <input
                    type="text"
                    value={formData.apellido}
                    onChange={(e) => setFormData({ ...formData, apellido: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-buttons">
                  <button type="submit" className="btn-save">Guardar Cambios</button>
                  <button type="button" className="btn-cancel" onClick={() => setOpenEdit(false)}>
                    Cancelar
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

        {/* ── CONTRATOS ──────────────────────────────────────────────────── */}
        <section className="contracts-section">
          <h3 className="section-title">Gestión de Contratos</h3>

          <nav className="tab-navigation">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
                {contratos[tab.id].length > 0 && (
                  <span className="tab-count-mobile">{contratos[tab.id].length}</span>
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
                  className="contract-card"
                >
                  <div className="card-body">
                    {contrato.servicioTitulo && (
                      <p className="pro-name">{contrato.servicioTitulo}</p>
                    )}
                    <h4 className="contract-title">{contrato.titulo}</h4>
                    <div className="date-info">
                      <span>{formatFecha(contrato.fechaCreacion)}</span>
                    </div>
                  </div>

                  <div className="card-footer" style={{ marginTop: '0', borderTop: 'none', alignItems: 'center' }}>
                    <span style={{
                      background: 'rgba(255,255,255,0.15)',
                      borderRadius: '50%',
                      padding: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                      </svg>
                    </span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="empty-state">No hay contratos {activeTab}.</div>
            )}
          </div>

        </section>

      </div>
    </div>
  );
}