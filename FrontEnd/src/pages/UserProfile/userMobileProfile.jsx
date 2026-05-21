import { useState, useContext, useEffect } from 'react';
import { UserContext } from '../../context/trabajadorContext'; 
import './userMobileProfile.css';
import { getUsuario, setPhoto } from '../../Services/usuarioService';

export default function UserMobileProfile(){

  const [usuario, setUsuario] = useState();

  const [activeTab, setActiveTab] = useState('pendientes');

  const [openImage, setOpenImage] = useState(false);

  const [openEdit, setOpenEdit] = useState(false);

  const [openPassword, setOpenPassword] = useState(false);

  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: ''
  });

  const [passwordData, setPasswordData] = useState({
    actual: '',
    nueva: ''
  });

  const { contextData, setContextData } =
    useContext(UserContext);

  useEffect(() => {

    const userData = async () => {

      try {

        const data = await getUsuario();

        setUsuario(data);

        setFormData({
          nombre: data.nombre || '',
          apellido: data.apellido || '',
          email: data.email || ''
        });

      } catch (error) {

        console.error(
          "Error al obtener los datos del usuario",
          error
        );
      }
    };

    userData();

  }, []);

  const handlePhoto = async (e) => {

    const archivo = e.target.files[0];

    if (!archivo) return;

    try {

      await setPhoto(archivo);

      const usuarioActualizado = await getUsuario();

      setUsuario(usuarioActualizado);

      alert("Foto actualizada");

    } catch (error) {

      console.log(error);

    }
  };

  const contratos = {

    pendientes: [

      {
        id: 1,
        titulo: 'Instalación Eléctrica',
        pro: 'Ing. Carlos Ruiz',
        fecha: '24 Mayo, 2024',
        status: 'PENDIENTE',
        icon: 'bolt'
      },

      {
        id: 2,
        titulo: 'Revisión Tuberías',
        pro: 'Mario Fontanero',
        fecha: '28 Mayo, 2024',
        status: 'PENDIENTE',
        icon: 'edit'
      },
    ],

    aceptados: [],

    rechazados: []
  };

  const tabs = [
    { id: 'pendientes', label: 'Pendientes' },
    { id: 'aceptados', label: 'Aceptados' },
    { id: 'rechazados', label: 'Rechazados' }
  ];

  return (

    <div className="user-mobile-profile">

      <main className="mobile-content">

        {/* PROFILE */}

        <section className="profile-hero-card">

          <div className="avatar-container">

            <img
              src={usuario?.fotoPerfil}
              alt="avatar"
              className="user-avatar"
              onClick={() => setOpenImage(true)}
            />

          </div>

          {/* IMAGEN GRANDE */}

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

          <h2 className="user-name">

            {usuario?.nombre} {usuario?.apellido}

          </h2>

          <div className="user-stats">

            <span className="material-icons star">

              star

            </span>

            <strong>4.7</strong>

          </div>

          {/* CAMBIAR FOTO */}

          <label
            htmlFor="upload-photo-mobile"
            className="btn-edit-profile"
          >

            Cambiar Foto

          </label>

          <input
            id="upload-photo-mobile"
            type="file"
            accept="image/*"
            style={{ display: "none" }}
            onChange={handlePhoto}
          />

          {/* EDITAR */}

          <button
            className="btn-open-edit"
            onClick={() => setOpenEdit(true)}
          >

            

            Editar

          </button>

        </section>
{/* MODAL EDITAR */}

{
  openEdit && (

    <div
      className="edit-modal"
      onClick={() => setOpenEdit(false)}
    >

      <div
        className="edit-modal-content"
        onClick={(e) => e.stopPropagation()}
      >

        <h3>Editar Perfil</h3>

        <form className="edit-form">

          <div className="form-group">

            <label>Nombre</label>

            <input
              type="text"
              value={formData.nombre}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  nombre: e.target.value
                })
              }
            />

          </div>

          <div className="form-group">

            <label>Apellido</label>

            <input
              type="text"
              value={formData.apellido}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  apellido: e.target.value
                })
              }
            />

          </div>

          <div className="form-group">

            <label>Email</label>

            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value
                })
              }
            />

          </div>

          <div className="form-buttons">

            <button
              type="button"
              className="btn-save"
            >

              Guardar Cambios

            </button>

            <button
              type="button"
              className="btn-password"
              onClick={() => {

                setOpenEdit(false);

                setOpenPassword(true);

              }}
            >

              Cambiar Contraseña

            </button>

            <button
              type="button"
              className="btn-cancel"
              onClick={() => setOpenEdit(false)}
            >

              Cancelar

            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

{/* MODAL PASSWORD */}

{
  openPassword && (

    <div
      className="edit-modal"
      onClick={() => setOpenPassword(false)}
    >

      <div
        className="edit-modal-content"
        onClick={(e) => e.stopPropagation()}
      >

        <h3>Cambiar Contraseña</h3>

        <form className="edit-form">

          <div className="form-group">

            <label>Contraseña Actual</label>

            <input
              type="password"
              value={passwordData.actual}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  actual: e.target.value
                })
              }
            />

          </div>

          <div className="form-group">

            <label>Nueva Contraseña</label>

            <input
              type="password"
              value={passwordData.nueva}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  nueva: e.target.value
                })
              }
            />

          </div>

          <div className="form-buttons">

            <button
              type="button"
              className="btn-save"
            >

              Cambiar Contraseña

            </button>

            <button
              type="button"
              className="btn-cancel"
              onClick={() => setOpenPassword(false)}
            >

              Cancelar

            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

        {/* CONTRATOS */}

        <section className="contracts-section">

          <h3 className="section-title">

            Gestión de Contratos

          </h3>

          <nav className="tab-navigation">

            {tabs.map(tab => (

              <button 
                key={tab.id}
                className={`tab-btn ${
                  activeTab === tab.id ? 'active' : ''
                }`}
                onClick={() => setActiveTab(tab.id)}
              >

                {tab.label}

              </button>
            ))}

          </nav>

          <div className="contracts-list">

            {contratos[activeTab].length > 0 ? (

              contratos[activeTab].map(contrato => (

                <div
                  key={contrato.id}
                  className="contract-card"
                >

                  <div className="card-top">

                    <span className="status-label">

                      {contrato.status}

                    </span>

                  </div>

                  <div className="card-body">

                    <h4 className="contract-title">

                      {contrato.titulo}

                    </h4>

                    <p className="pro-name">

                      Profesional: {contrato.pro}

                    </p>

                  </div>

                  <div className="card-footer">

                    <div className="date-info">

                      <span className="material-icons">

                        calendar_today

                      </span>

                      <span>{contrato.fecha}</span>

                    </div>

                    <span className="material-icons arrow">

                      chevron_right

                    </span>

                  </div>

                </div>
              ))

            ) : (

              <div className="empty-state">

                No hay contratos {activeTab}.

              </div>
            )}

          </div>

        </section>

      </main>

    </div>
  );
}