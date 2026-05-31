import React, { useState, useEffect } from 'react';
import './trabajadorMobile.css';
import '../PerfilPublico/PerfilPublico.css';

import obtenerOficios from '../../Services/oficioService.js';
import { crearServicio } from '../../Services/servicioService.js';
import {
  obtenerTrabajadorActual,
  actualizarTrabajador,
  setPhoto
} from '../../Services/trabajadorService.js';

import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

import { FaArrowLeft } from "react-icons/fa";
import { FaCog } from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import { FiBriefcase } from "react-icons/fi";
import { FaUser } from "react-icons/fa";

export default function TrabajadorMobile() {

  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [oficios, setOficios] = useState([]);
  const [oficiosTrabajador, setOficiosTrabajador] = useState([]);

  const [formData, setFormData] = useState({
    titulo: '',
    oficio: '',
    descripcion: ''
  });

  const [editFormData, setEditFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    oficios: []
  });

  const [trabajadorInfo, setTrabajadorInfo] = useState({
    nombre: '',
    apellido: '',
    email: '',
    oficios: []
  });

  const [trabajadorId, setTrabajadorId] = useState(null);
  const [fotoPerfil, setFotoPerfil] = useState(null);

  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      await setPhoto(file, trabajadorId);
      const reader = new FileReader();
      reader.onload = (ev) => setFotoPerfil(ev.target.result);
      reader.readAsDataURL(file);
      toast.success('Foto actualizada correctamente');
    } catch (error) {
      toast.error(error.message || 'Error al actualizar foto');
    }
  };

  const toggleModal = () => {
    setShowModal(!showModal);
  };

  const toggleEditModal = () => {
    setShowEditModal(!showEditModal);
  };

  const handleCancelEdit = () => {

    setEditFormData({
      nombre: trabajadorInfo.nombre,
      apellido: trabajadorInfo.apellido,
      email: trabajadorInfo.email,
      oficios: [...trabajadorInfo.oficios]
    });

    toggleEditModal();
  };

  const handleOficioToggle = (oficio) => {

    setEditFormData(prev => {

      const oficiosActuales = prev.oficios || [];

      if (oficiosActuales.includes(oficio)) {

        return {
          ...prev,
          oficios: oficiosActuales.filter(o => o !== oficio)
        };

      } else {

        return {
          ...prev,
          oficios: [...oficiosActuales, oficio]
        };

      }

    });

  };

  const handleEditChange = (e) => {

    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    });

  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleEditSubmit = async (e) => {

    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(editFormData.email)) {
      toast.error("Formato de Email incorrecto");
      return;
    }



    try {

      await actualizarTrabajador(
        trabajadorId,
        editFormData
      );

      setTrabajadorInfo(editFormData);

      toast.success("Datos actualizados correctamente");

      setShowEditModal(false);

    } catch (error) {

      console.error(error);

      if (error.message.includes("Token")) {
        window.location.href = "/login";
      } else {
        toast.error(
          error.message ||
          "Error al actualizar los datos"
        );
      }
    }
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      !formData.titulo ||
      !formData.oficio ||
      !formData.descripcion
    ) {
      return toast.warning(
        "Por favor, complete todos los campos obligatorios"
      );
    }

    try {

      const payload = {
        titulo: formData.titulo,
        oficio: formData.oficio,
        descripcion: formData.descripcion,
        trabajadorId: trabajadorId
      };

      await crearServicio(payload);

      toast.success("Servicio publicado correctamente");

      setShowModal(false);

      setFormData({
        titulo: '',
        oficio: '',
        descripcion: ''
      });

    } catch (error) {

      console.error(error);

      toast.error(
        error.message ||
        "Error al crear el servicio"
      );
    }
  };

  useEffect(() => {

    const fetchTrabajador = async () => {

      try {

        const data = await obtenerTrabajadorActual();

        setTrabajadorInfo({
          nombre: data.nombre,
          apellido: data.apellido,
          email: data.email,
          oficios: data.oficios || []
        });

        setEditFormData({
          nombre: data.nombre,
          apellido: data.apellido,
          email: data.email,
          oficios: data.oficios || []
        });

        setTrabajadorId(data._id);

        setOficiosTrabajador(data.oficios || []);

        if (data.fotoPerfil) setFotoPerfil(data.fotoPerfil);

      } catch (error) {

        console.error(error);

        toast.error(
          "Error al cargar los datos del trabajador"
        );
      }
    };

    const fetchOficios = async () => {

      try {

        const data = await obtenerOficios();

        setOficios(data);

      } catch (error) {

        console.error(error);

        toast.error(
          "Error al cargar los oficios"
        );
      }
    };

    fetchTrabajador();
    fetchOficios();

  }, []);

  const getOficioImg = (titulo) => {
    const found = oficios.find(o => o.titulo.toLowerCase() === titulo.toLowerCase());
    return found?.imagenUrl || '';
  };

  return (

    <div className="mobile-profile-container">

      {/* APP BAR */}

      {/* <header className="app-bar">

        <Link to="/home">
          <FaArrowLeft className="material-icons" />
        </Link>

        <h1>Profile</h1>

        <FaCog
          className="material-icons"
          onClick={toggleEditModal}
        />

      </header> */}

      {/* HERO */}

      <section className="profile-hero">


        <div className="avatar-wrapper">
          {fotoPerfil ? (
            <img
              src={fotoPerfil}
              alt="Foto de perfil"
              className="user-avatar"
              style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '50%' }}
            />
          ) : (
            <div className="avatar-placeholder">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
          )}
          <label
            htmlFor="upload-photo-trabajador-mobile"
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
            id="upload-photo-trabajador-mobile"
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handlePhoto}
          />
        </div>

        <div className="public-profile-info-text">
          <h2 className="public-profile-name">{trabajadorInfo.nombre} {trabajadorInfo.apellido}</h2>
          <span className="public-profile-badge">
            {trabajadorInfo.email}
          </span>
        </div>


        <button
          className="btn-edit-profile"
          onClick={toggleEditModal}
        >
          Editar perfil
        </button>

      </section>

      {/* CONTENIDO */}

      <section className="content-area">

        <div className="services-list">

          <button
            className="btn-add-service"
            onClick={toggleModal}
          >
            Publicar Nuevo Servicio
          </button>

          <div className="public-services-grid">
            {trabajadorInfo.oficios && trabajadorInfo.oficios.length > 0 ? (
              trabajadorInfo.oficios.map((ofi, i) => {
                const img = getOficioImg(ofi);
                return (
                  <Link
                    key={i}
                    to={`/trabajador/${trabajadorId}/servicios/${ofi}`}
                    className="public-service-card"
                    style={img ? {
                      backgroundImage: `linear-gradient(135deg, rgba(10, 37, 80, 0.85) 0%, rgba(20, 80, 160, 0.6) 100%), url("${img}")`,
                      textDecoration: 'none'
                    } : { textDecoration: 'none' }}
                  >
                    <div className="public-service-card-content">
                      <h4 className="public-service-title">
                        {ofi.charAt(0).toUpperCase() + ofi.slice(1)}
                      </h4>
                      <div className="service-arrow">
                        <small style={{ fontWeight: 'bold' }}>Ver servicios activos <span>→</span></small>
                      </div>
                    </div>
                  </Link>
                );
              })
            ) : (
              <p style={{ color: '#64748b' }}>Aún no tienes oficios activos.</p>
            )}
          </div>
        </div>

      </section>

      {/* MODAL EDITAR */}

      {showEditModal && (

        <div className="modal-overlay">

          <div className="modal-content">

            <h3>Editar Perfil</h3>

            <form onSubmit={handleEditSubmit}>

              <input
                name="nombre"
                placeholder="Nombre"
                value={editFormData.nombre}
                onChange={handleEditChange}
              />

              <input
                name="apellido"
                placeholder="Apellido"
                value={editFormData.apellido}
                onChange={handleEditChange}
              />

              <input
                name="email"
                placeholder="Email"
                value={editFormData.email}
                onChange={handleEditChange}
              />

              <div className="oficios-checkbox-grid">

                {oficios.map((oficio) => (

                  <label
                    key={oficio._id}
                    className={
                      editFormData.oficios.includes(oficio.titulo)
                        ? 'selected'
                        : ''
                    }
                  >

                    <input
                      type="checkbox"
                      value={oficio.titulo}
                      checked={editFormData.oficios.includes(oficio.titulo)}
                      onChange={() =>
                        handleOficioToggle(oficio.titulo)
                      }
                    />

                    {oficio.titulo}

                  </label>

                ))}

              </div>

              <div className="modal-actions">

                <button
                  type="button"
                  onClick={handleCancelEdit}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="btn-save"
                >
                  Guardar
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* MODAL SERVICIO */}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Nuevo Servicio</h2>

            <form className="service-form" onSubmit={handleSubmit}>

              <label>Título del Servicio</label>
              <input
                type="text"
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
                placeholder="Ej: Reparación de caños de agua"
              />

              <label>Selecciona el Oficio asociado</label>
              <select
                name="oficio"
                value={formData.oficio}
                onChange={handleChange}
              >
                <option value="">Seleccionar oficio</option>
                {oficiosTrabajador.map((oficioTrabajador) => (
                  <option key={oficioTrabajador} value={oficioTrabajador}>
                    {oficioTrabajador.charAt(0).toUpperCase() + oficioTrabajador.slice(1)}
                  </option>
                ))}
              </select>

              <label>Descripción del servicio</label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                placeholder="Ej: Instalaciones eléctricas completas y reparaciones..."
                rows="4"
              ></textarea>

              <div className="modal-actions">
                <button type="button" className="btn-cancel" onClick={toggleModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn-submit">
                  Publicar servicio
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Editar Perfil</h2>

            <form className="service-form" onSubmit={handleEditSubmit} noValidate>

              <label>Nombre</label>
              <input
                type="text"
                name="nombre"
                value={editFormData.nombre}
                onChange={handleEditChange}
                placeholder="Ingresa tu nombre"
              />

              <label>Apellido</label>
              <input
                type="text"
                name="apellido"
                value={editFormData.apellido}
                onChange={handleEditChange}
                placeholder="Ingresa tu apellido"
              />

              <label>Email</label>
              <input
                type="email"
                name="email"
                value={editFormData.email}
                onChange={handleEditChange}
                placeholder="Ingresa tu email"
              />

              <label>Seleccioná tus oficios</label>
              <div className="oficios-scroll-area-mobile">
                <div className="oficios-checkbox-grid">
                  {oficios.map((oficio) => (
                    <label key={oficio._id} className={`oficio-checkbox-item ${editFormData.oficios.includes(oficio.titulo) ? 'selected' : ''}`}>
                      <input
                        type="checkbox"
                        value={oficio.titulo}
                        checked={editFormData.oficios.includes(oficio.titulo)}
                        onChange={() => handleOficioToggle(oficio.titulo)}
                      />
                      {oficio.titulo.charAt(0).toUpperCase() + oficio.titulo.slice(1)}
                    </label>
                  ))}
                </div>
              </div>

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

      {/* FOOTER */}

      {/* <footer className="bottom-nav">

        <div className="nav-icon">
          <FiHome />
        </div>

        <div className="nav-icon">
          <FiBriefcase />
        </div>

        <div className="nav-icon active">
          <FaUser />
        </div>

      </footer> */}

    </div>
  );
}