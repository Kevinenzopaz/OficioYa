import React, { useState, useEffect } from 'react';
import './trabajadorMobile.css';

import obtenerOficios from '../../Services/oficioService.js';
import { crearServicio } from '../../Services/servicioService.js';
import {
  obtenerTrabajadorActual,
  actualizarTrabajador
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

  const [activeTab, setActiveTab] = useState('servicios');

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

  return (

    <div className="mobile-profile-container">

      {/* APP BAR */}

      <header className="app-bar">

        <Link to="/home">
          <FaArrowLeft className="material-icons" />
        </Link>

        <h1>Profile</h1>

        <FaCog
          className="material-icons"
          onClick={toggleEditModal}
        />

      </header>

      {/* HERO */}

      <section className="profile-hero">

        <div className="avatar-wrapper">

          <div className="avatar-placeholder">
            <span className="material-icons">
              person
            </span>
          </div>

          <div className="status-badge">
            <span className="material-icons">
              verified
            </span>
          </div>

        </div>

        <h2 className="profile-name">
          {trabajadorInfo.nombre} {trabajadorInfo.apellido}
        </h2>

        <p className="profile-email">
          {trabajadorInfo.email}
        </p>

        <button
          className="btn-edit-profile"
          onClick={toggleEditModal}
        >
          Editar perfil
        </button>

      </section>

      {/* TABS */}

      <nav className="tab-nav">

        <button
          className={`tab-item ${
            activeTab === 'servicios'
            ? 'active'
            : ''
          }`}
          onClick={() => setActiveTab('servicios')}
        >
          Servicios
        </button>

        <button
          className={`tab-item ${
            activeTab === 'sobremi'
            ? 'active'
            : ''
          }`}
          onClick={() => setActiveTab('sobremi')}
        >
          Sobre Mi
        </button>

      </nav>

      {/* CONTENIDO */}

      <section className="content-area">

        {activeTab === 'servicios' && (

          <div className="services-list">

            <button
              className="btn-add-service"
              onClick={toggleModal}
            >
              Publicar Nuevo Servicio
            </button>

            {trabajadorInfo.oficios &&
            trabajadorInfo.oficios.length > 0 ? (

              trabajadorInfo.oficios.map((s, i) => (

                <div
                  key={i}
                  className="service-card-gradient"
                >

                  <div className="service-content">

                    <span className="material-icons">
                      bolt
                    </span>

                    <span className="service-title">
                      {s}
                    </span>

                  </div>

                </div>

              ))

            ) : (

              <p>No tienes oficios activos</p>

            )}

          </div>

        )}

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

            <h3>Nuevo Servicio</h3>

            <form onSubmit={handleSubmit}>

              <input
                name="titulo"
                placeholder="Título del servicio"
                value={formData.titulo}
                onChange={handleChange}
              />

              <select
                name="oficio"
                value={formData.oficio}
                onChange={handleChange}
              >

                <option value="">
                  Seleccionar oficio
                </option>

                {oficiosTrabajador.map((oficioTrabajador) => (

                  <option
                    key={oficioTrabajador}
                    value={oficioTrabajador}
                  >
                    {oficioTrabajador}
                  </option>

                ))}

              </select>

              <textarea
                name="descripcion"
                placeholder="Descripción"
                value={formData.descripcion}
                onChange={handleChange}
              />

              <div className="modal-actions">

                <button
                  type="button"
                  onClick={toggleModal}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="btn-save"
                >
                  Publicar
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* FOOTER */}

      <footer className="bottom-nav">

        <div className="nav-icon">
          <FiHome />
        </div>

        <div className="nav-icon">
          <FiBriefcase />
        </div>

        <div className="nav-icon active">
          <FaUser />
        </div>

      </footer>

    </div>
  );
}