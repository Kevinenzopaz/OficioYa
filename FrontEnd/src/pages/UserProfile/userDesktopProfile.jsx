import React, {
  useEffect,
  useState
} from 'react';

import './UserDesktopProfile.css';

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

export default function UserDesktopProfile() {

  const [openImage, setOpenImage] =
    useState(false);

  const [usuario, setUsuario] =
    useState();

  const [activeTab, setActiveTab] =
    useState('pendientes');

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

  const [contratos, setContratos] =
    useState({
      pendientes: [],
      aceptados: [],
      rechazados: []
    });

  useEffect(() => {

    const cargarDatos = async () => {

      try {

        const data =
          await getUsuario();

        setUsuario(data);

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
          pendientes:
            contratosRevision || [],
          aceptados:
            contratosAceptados || [],
          rechazados:
            contratosRechazados || []
        });

      } catch (error) {

        console.error(
          "Error al obtener los datos",
          error
        );

      }
    };

    cargarDatos();

  }, []);

  const handlePhoto = async (e) => {

    const archivo =
      e.target.files[0];

    if (!archivo) return;

    try {

      await setPhoto(archivo);

      const usuarioActualizado =
        await getUsuario();

      setUsuario(
        usuarioActualizado
      );

      alert("Foto actualizada");

    } catch (error) {

      console.log(error);

    }
  };

  const handleFotosResenia = (e) => {

    setReseniaData({
      ...reseniaData,
      fotos:
        Array.from(e.target.files)
    });
  };

  const handleCrearResenia =
    async () => {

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

        alert(
          "Error al crear reseña"
        );

      }
    };

  return (

    <div className="user-profile-layout">

      <header className="profile-hero-card">

        <div className="hero-flex">

          <div className="profile-main-info">

            <div className="avatar-wrapper">

              <img
                src={usuario?.fotoPerfil}
                className="user-avatar"
                onClick={() =>
                  setOpenImage(true)
                }
              />

            </div>

            {
              openImage && (

                <div
                  className="image-modal"
                  onClick={() =>
                    setOpenImage(false)
                  }
                >

                  <img
                    src={usuario?.fotoPerfil}
                    className="image-modal-content"
                  />

                </div>
              )
            }

            <div className="user-text-details">

              <h1>

                {usuario?.nombre}
                {' '}
                {usuario?.apellido}

              </h1>

              <p className="user-email">

                {usuario?.email}

              </p>

              <div className="user-stats-row">

                <div className="rating-stars">

                  <span className="star-half">

                    ★

                  </span>

                  <span className="rating-number">

                    (5.0)

                  </span>

                </div>

              </div>

            </div>

          </div>

          <label
            htmlFor="upload-photo"
            className="btn-edit-profile"
          >

            Cambiar Foto

          </label>

          <input
            id="upload-photo"
            type="file"
            accept="image/*"
            style={{
              display: "none"
            }}
            onChange={handlePhoto}
          />

        </div>

      </header>

      <div className="profile-grid">

        <aside className="config-column">

          <div className="white-card">

            <div className="card-header">

              <h2>
                Datos Personales
              </h2>

            </div>

            <form className="config-form">

              <div className="form-group">

                <label>Nombre</label>

                <input
                  type="text"
                  defaultValue={
                    usuario?.nombre
                  }
                />

              </div>

              <div className="form-group">

                <label>Apellido</label>

                <input
                  type="text"
                  defaultValue={
                    usuario?.apellido
                  }
                />

              </div>

              <div className="form-group">

                <label>
                  Correo Electrónico
                </label>

                <input
                  type="email"
                  defaultValue={
                    usuario?.email
                  }
                />

              </div>

              <button
                type="submit"
                className="btn-save-changes"
              >

                Guardar Cambios

              </button>

              <button
                type="submit"
                className="btn-save-changes"
              >

                Cambiar Contraseña

              </button>

            </form>

          </div>

        </aside>

        <main className="contracts-column">

          <div className="white-card">

            <div className="card-header">

              <h2>
                Gestión de Contratos
              </h2>

            </div>

            <nav className="contracts-tabs">

              <button
                className={
                  activeTab ===
                    'pendientes'
                    ? 'active'
                    : ''
                }
                onClick={() =>
                  setActiveTab(
                    'pendientes'
                  )
                }
              >

                Contratos Revision

              </button>

              <button
                className={
                  activeTab ===
                    'aceptados'
                    ? 'active'
                    : ''
                }
                onClick={() =>
                  setActiveTab(
                    'aceptados'
                  )
                }
              >

                Contratos Aceptados

              </button>

              <button
                className={
                  activeTab ===
                    'rechazados'
                    ? 'active'
                    : ''
                }
                onClick={() =>
                  setActiveTab(
                    'rechazados'
                  )
                }
              >

                Contratos Rechazados

              </button>

            </nav>

            <div className="contracts-list">

              {
                contratos[
                  activeTab
                ].length > 0 ? (

                  contratos[
                    activeTab
                  ].map(
                    (contrato) => (

                      <div
                        key={
                          contrato._id
                        }
                        className="contract-item-card"
                      >

                        <div className="contract-info">

                          <span className="contract-category">

                            {
                              contrato.estado
                            }

                          </span>

                          <h3>

                            {
                              contrato.titulo
                            }

                          </h3>

                          <div className="pro-info">

                            <span className="material-icons">

                              person

                            </span>

                            <span>

                              {
                                contrato.descripcion
                              }

                            </span>

                            <span className="material-icons">

                              calendar_today

                            </span>

                            <span>

                              {
                                new Date(
                                  contrato.fechaCreacion
                                )
                                  .toLocaleDateString()
                              }

                            </span>

                          </div>

                        </div>

                        <div className="contract-status-area">

                          <span className="status-badge">

                            {
                              contrato.estado
                            }

                          </span>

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

                                setOpenResenia(
                                  true
                                );

                              }}
                            >

                              Agregar
                              Reseña

                            </button>
                          )
                        }

                      </div>
                    )
                  )

                ) : (

                  <div className="empty-state">

                    No hay contratos
                    en esta sección.

                  </div>
                )
              }

            </div>

          </div>

        </main>

      </div>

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

              <h3>
                Crear Reseña
              </h3>

              <div className="form-group">

                <label>
                  Descripción
                </label>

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

                <label>
                  Fotos
                </label>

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

                <label>
                  Puntaje
                </label>

                <div className="stars-container">

                  {
                    [
                      1,
                      2,
                      3,
                      4,
                      5
                    ].map(
                      (star) => (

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
                              puntaje:
                                star
                            })
                          }
                        >

                          star

                        </span>
                      )
                    )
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

                  Guardar
                  Reseña

                </button>

                <button
                  className="btn-cancel"
                  onClick={() =>
                    setOpenResenia(
                      false
                    )
                  }
                >

                  Cancelar

                </button>

              </div>

            </div>

          </div>
        )
      }

    </div>
  );
};