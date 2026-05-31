import { useState, useContext, useEffect } from 'react';
import { UserContext } from '../../context/trabajadorContext';
import './userMobileProfile.css';

import {
  getUsuario,
  setPhoto
} from '../../Services/usuarioService';

import {
  obtenerContratosEnRevision,
  obtenerContratosRechazados,
  obtenerContratosAceptados
} from '../../Services/contratoService';

import {
  crearResenia
} from '../../Services/reseniaService';

export default function UserMobileProfile() {

  const [usuario, setUsuario] = useState();

  const [activeTab, setActiveTab] = useState('pendientes');

  const [openImage, setOpenImage] = useState(false);

  const [openEdit, setOpenEdit] = useState(false);

  const [openPassword, setOpenPassword] = useState(false);

  const [openResenia, setOpenResenia] =
    useState(false);

  const [
    contratoSeleccionado,
    setContratoSeleccionado
  ] = useState(null);

  const [reseniaData, setReseniaData] =
    useState({
      descripcion: '',
      puntaje: 1,
      fotos: []
    });

  const [contratos, setContratos] = useState({
    pendientes: [],
    aceptados: [],
    rechazados: []
  });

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

    const cargarDatos = async () => {

      try {

        const data = await getUsuario();

        setUsuario(data);

        setFormData({
          nombre: data.nombre || '',
          apellido: data.apellido || '',
          email: data.email || ''
        });

        const [
          contratosRevision,
          contratosAceptados,
          contratosRechazados
        ] = await Promise.all([
          obtenerContratosEnRevision(),
          obtenerContratosAceptados(),
          obtenerContratosRechazados()
        ]);

        setContratos({
          pendientes: contratosRevision || [],
          aceptados: contratosAceptados || [],
          rechazados: contratosRechazados || []
        });

      } catch (error) {

        console.error(
          "Error al obtener los datos del usuario",
          error
        );

      }
    };

    cargarDatos();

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

  const handleFotosResenia = (e) => {

    setReseniaData({
      ...reseniaData,
      fotos: Array.from(e.target.files)
    });
  };

  const handleCrearResenia = async () => {

    try {

      await crearResenia({

        contratoId:
          contratoSeleccionado._id,

        trabajadorId:
          contratoSeleccionado.trabajadorId,

        usuarioId:
          contratoSeleccionado.usuarioId,

        descripcion:
          reseniaData.descripcion,

        puntaje:
          reseniaData.puntaje,

        fotos:
          reseniaData.fotos

      });

      alert("Reseña creada");

      setOpenResenia(false);

      setReseniaData({
        descripcion: '',
        puntaje: 1,
        fotos: []
      });

    } catch (error) {

      console.log(error);

      alert("Error al crear reseña");

    }
  };

  const tabs = [
    { id: 'pendientes', label: 'Revision' },
    { id: 'aceptados', label: 'Aceptados' },
    { id: 'rechazados', label: 'Rechazados' }
  ];

  return (

    <div className="user-mobile-profile">

      <main className="mobile-content">

        <section className="profile-hero-card">

          <div className="avatar-container">

            <img
              src={usuario?.fotoPerfil}
              alt="avatar"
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

          <h2 className="user-name">

            {usuario?.nombre} {usuario?.apellido}

          </h2>

          <div className="user-stats">

            <span className="material-icons star">

              star

            </span>

            <strong>4.7</strong>

          </div>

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

          <button
            className="btn-open-edit"
            onClick={() => setOpenEdit(true)}
          >

            Editar

          </button>

        </section>

        <section className="contracts-section">

          <h3 className="section-title">

            Gestión de Contratos

          </h3>

          <nav className="tab-navigation">

            {tabs.map(tab => (

              <button
                key={tab.id}
                className={`tab-btn ${
                  activeTab === tab.id
                    ? 'active'
                    : ''
                }`}
                onClick={() =>
                  setActiveTab(tab.id)
                }
              >

                {tab.label}

              </button>
            ))}

          </nav>

          <div className="contracts-list">

            {
              contratos[activeTab].length > 0 ? (

                contratos[activeTab].map(
                  (contrato) => (

                    <div
                      key={contrato._id}
                      className="contract-card"
                    >

                      <div className="card-top">

                        <span className="status-label">

                          {
                            contrato.estado?.toUpperCase()
                          }

                        </span>

                      </div>

                      <div className="card-body">

                        <h4 className="contract-title">

                          {contrato.titulo}

                        </h4>

                        <p className="pro-name">

                          {contrato.descripcion}

                        </p>

                      </div>

                      <div className="card-footer">

                        <div className="date-info">

                          <span className="material-icons">

                            calendar_today

                          </span>

                          <span>

                            {
                              new Date(
                                contrato.fechaCreacion
                              ).toLocaleDateString()
                            }

                          </span>

                        </div>

                      </div>

                      {
                        activeTab ===
                          'aceptados' && (

                          <button
                            className="btn-resenia"
                            onClick={() => {

                              setContratoSeleccionado(
                                contrato
                              );

                              setOpenResenia(true);

                            }}
                          >

                            Agregar Reseña

                          </button>
                        )
                      }

                    </div>
                  )
                )

              ) : (

                <div className="empty-state">

                  No hay contratos {activeTab}.

                </div>
              )
            }

          </div>

        </section>

        {
          openResenia && (

            <div
              className="edit-modal"
              onClick={() =>
                setOpenResenia(false)
              }
            >

              <div
                className="edit-modal-content"
                onClick={(e) =>
                  e.stopPropagation()
                }
              >

                <h3>Crear Reseña</h3>

                <div className="form-group">

                  <label>Descripción</label>

                  <textarea
                    className="resenia-textarea"
                    value={
                      reseniaData.descripcion
                    }
                    onChange={(e) =>
                      setReseniaData({
                        ...reseniaData,
                        descripcion:
                          e.target.value
                      })
                    }
                  />

                </div>

                <div className="form-group">

                  <label>Fotos</label>

                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={
                      handleFotosResenia
                    }
                  />

                </div>

                <div className="form-group">

                  <label>Puntaje</label>

                  <div className="stars-container">

                    {
                      [1, 2, 3, 4, 5]
                        .map((star) => (

                          <span
                            key={star}
                            className={`material-icons star-rate ${
                              reseniaData.puntaje
                                >= star
                                ? 'active-star'
                                : ''
                            }`}
                            onClick={() =>
                              setReseniaData({
                                ...reseniaData,
                                puntaje: star
                              })
                            }
                          >

                            star

                          </span>
                        ))
                    }

                  </div>

                </div>

                <div className="form-buttons">

                  <button
                    className="btn-save"
                    onClick={
                      handleCrearResenia
                    }
                  >

                    Guardar Reseña

                  </button>

                  <button
                    className="btn-cancel"
                    onClick={() =>
                      setOpenResenia(false)
                    }
                  >

                    Cancelar

                  </button>

                </div>

              </div>

            </div>
          )
        }

      </main>

    </div>
  );
}