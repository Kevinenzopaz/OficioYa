import React, { useEffect, useState } from 'react';
import './UserDesktopProfile.css';
import { getUsuario,setPhoto } from '../../Services/usuarioService';

export default function UserDesktopProfile(){
   
const [openImage, setOpenImage] = useState(false);
  const handlePhoto = async (e) => {

    const archivo = e.target.files[0];

    if (!archivo) return;

    try {

      await setPhoto(archivo);

      alert("Foto actualizada");

    } catch (error) {

      console.log(error);

    }
  };
    const [usuario, setUsuario] = useState();
      useEffect(() => {
            const userData = async () => {
                try {
                    const data = await getUsuario();
                    setUsuario(data)
                    console.log(data)
                    console.log(data.fotoPerfil)
                } catch (error) {
                    console.error("Error al obtener los datos del usuario", error);
                }
            };
            userData();
        }, []);
    
    
  const [activeTab, setActiveTab] = useState('pendientes');

  const userData = {
    nombre: 'Alejandro',
    apellido: 'Martínez',
    email: 'alejandro.mtz@email.com',
    rating: 4.8,
    totalServicios: 12,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200'
  };

  const contratos = {
    pendientes: [
      { id: 1, categoria: 'Mantenimiento', titulo: 'Instalación Sistema Eléctrico', pro: 'Ing. Roberto Gómez', fecha: '24 Oct, 2024', status: 'PENDIENTE' },
      { id: 2, categoria: 'Diseño', titulo: 'Remodelación Cocina Moderna', pro: 'Arq. Elena Rivas', fecha: '18 Oct, 2024', status: 'PENDIENTE' },
      { id: 3, categoria: 'Legal', titulo: 'Asesoría Notarial Vivienda', pro: 'Lic. Marco Tulio', fecha: '15 Oct, 2024', status: 'PENDIENTE' },
    ],
    aceptados: [],
    rechazados: []
  };

  return (
    <div className="user-profile-layout">
      {/* Header del Perfil */}
      <header className="profile-hero-card">
        <div className="hero-flex">
          <div className="profile-main-info">
             <div className="avatar-wrapper">

      <img
        src={usuario?.fotoPerfil}
        className="user-avatar"
        onClick={() => setOpenImage(true)}
      />

    </div>

    {
      openImage && (
        <div
          className="image-modal"
          onClick={() => setOpenImage(false)}
        >

          <img
            src={usuario?.fotoPerfil}
            className="image-modal-content"
          />

        </div>
      )
    }
            <div className="user-text-details">
              <h1>{usuario?.nombre} {usuario?.apellido}</h1>
              <p className="user-email">{usuario?.email}</p>
              <div className="user-stats-row">
                <div className="rating-stars">
                  <span className="star-half">★</span>
                  <span className="rating-number">( 5.0)</span>
                </div>
                <span className="stats-divider">•   </span>
               
              </div>
            </div>
          </div>
           <label htmlFor="upload-photo" className="btn-edit-profile">
        Cambiar Foto
      </label>

      <input
        id="upload-photo"
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handlePhoto}
      />
        </div>
      </header>

      <div className="profile-grid">
        {/* Columna Izquierda: Configuración */}
        <aside className="config-column">
          <div className="white-card">
            <div className="card-header">

              <h2>Datos Personales</h2>
            </div>
            <form className="config-form">
              <div className="form-group">
                <label>Nombre</label>
                <input type="text" defaultValue={usuario?.nombre} />
              </div>
              <div className="form-group">
                <label>Apellido</label>
                <input type="text" defaultValue={usuario?.apellido} />
              </div>
              <div className="form-group">
                <label>Correo Electrónico</label>
                <input type="email" defaultValue={usuario?.email} />
              </div>
              
              <button type="submit" className="btn-save-changes">Guardar Cambios</button>
              <button type="submit" className="btn-save-changes">Cambiar Contraseña </button>

            </form>
          </div>
        </aside>

        {/* Columna Derecha: Gestión de Contratos */}
        <main className="contracts-column">
          <div className="white-card">
            <div className="card-header">
              <h2>Gestión de Contratos</h2>
            </div>
            
            <nav className="contracts-tabs">
              <button 
                className={activeTab === 'pendientes' ? 'active' : ''} 
                onClick={() => setActiveTab('pendientes')}
              >
                Contratos Pendientes
              </button>
              <button 
                className={activeTab === 'aceptados' ? 'active' : ''} 
                onClick={() => setActiveTab('aceptados')}
              >
                Contratos Aceptados
              </button>
              <button 
                className={activeTab === 'rechazados' ? 'active' : ''} 
                onClick={() => setActiveTab('rechazados')}
              >
                Contratos Rechazados
              </button>
            </nav>

            <div className="contracts-list">
              {contratos[activeTab].length > 0 ? (
                contratos[activeTab].map(contrato => (
                  <div key={contrato.id} className="contract-item-card">
                    <div className="contract-info">
                      <span className="contract-category">{contrato.categoria}</span>
                      <h3>{contrato.titulo}</h3>
                      <div className="pro-info">
                        <span className="material-icons">person</span>
                        <span>{contrato.pro}</span>
                        <span className="material-icons">calendar_today</span>
                        <span>{contrato.fecha}</span>
                      </div>
                    </div>
                    <div className="contract-status-area">
                      <span className="status-badge">{contrato.status}</span>
                      <span className="material-icons">chevron_right</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">No hay contratos en esta sección.</div>
              )}
            </div>

            <button className="btn-view-history">Ver historial completo</button>
          </div>
        </main>
      </div>
    </div>
  );
};

