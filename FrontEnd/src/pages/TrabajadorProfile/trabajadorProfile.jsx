import React, { useState, useEffect } from 'react';
import './trabajadorProfile.css';
import obtenerOficios from '../../Services/oficioService.js';
import { crearServicio } from '../../Services/servicioService.js';
import { obtenerTrabajadorActual, actualizarTrabajador } from '../../Services/trabajadorService.js';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

export default function TrabajadorProfile() {
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [oficios, setOficios] = useState([]);

  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: ''
  });

  const [editFormData, setEditFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    oficio: ''
  });
  const [trabajadorInfo, setTrabajadorInfo] = useState({
    nombre: '',
    apellido: '',
    email: '',
    oficio: ''
  });
  const [trabajadorId, setTrabajadorId] = useState(null);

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
      oficio: trabajadorInfo.oficio
    });
    toggleEditModal();
  };

  const handleEditChange = (e) => {
    setEditFormData({
      ...editFormData,
      [e.target.name]: e.target.value
    });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();

    // Validaciones
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(editFormData.email)) {
      toast.error("Formato de Email incorrecto");
      return;
    }

    if (!editFormData.nombre.trim() || !editFormData.apellido.trim() || !editFormData.oficio) {
      toast.error("Campos incompletos");
      return;
    }

    try {
      await actualizarTrabajador(trabajadorId, editFormData);
      setTrabajadorInfo(editFormData);
      toast.success("Datos actualizados correctamente");
      setShowEditModal(false);
    } catch (error) {
      console.error(error);
      if (error.message.includes("Token")) {
        window.location.href = "/login";
      } else {
        toast.error(error.message || "Error al actualizar los datos");
      }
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
          oficio: data.oficio
        });
        setEditFormData({
          nombre: data.nombre,
          apellido: data.apellido,
          email: data.email,
          oficio: data.oficio
        });
        setTrabajadorId(data._id);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar los datos del trabajador");
      }
    };

    const fetchOficios = async () => {
      try {
        const data = await obtenerOficios();
        setOficios(data);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar los oficios");
      }
    };
    fetchTrabajador();
    fetchOficios();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.titulo || !formData.descripcion) {
      return toast.warning("Por favor, complete todos los campos obligatorios");
    }

    try {
      const payload = {
        titulo: formData.titulo,
        descripcion: formData.descripcion,
        trabajadorId: trabajadorId
      };

      await crearServicio(payload);

      toast.success("Servicio publicado correctamente");
      setShowModal(false);

      setFormData({
        titulo: '',
        descripcion: ''
      });

    } catch (error) {
      console.error(error);
      toast.error(error.message || "Error al crear el servicio");
    }
  };

  return (
    <div className="profile-container">
      <header className="profile-header">
        <div className="profile-info">
         <div className="avatar-placeholder"></div>
         <h2> {trabajadorInfo.nombre} {trabajadorInfo.apellido} </h2>
          <Link 
              to={`/trabajador/${trabajadorId}/servicios`} 
              className="trabajador-badge-oficio"
              style={{ textDecoration: 'none', color: 'inherit' }}
          >
            {trabajadorInfo.oficio ? trabajadorInfo.oficio.charAt(0).toUpperCase() + trabajadorInfo.oficio.slice(1) : 'Cargando...'}
          </Link>
        </div>
      </header>

      <main className="profile-content">
        <button className="btn-add-service" onClick={toggleModal}>
          Publicar servicio
        </button>

        <section className="my-services">
          <h3>Mis Servicios Activos</h3>
          <div className="service-card-mini">
          <Link 
            to={`/trabajador/${trabajadorId}/servicios`} 
            className="trabajador-badge-oficio"
            style={{ textDecoration: 'none', color: '#1e63d8', fontWeight: 'bold' }}
          >
           {trabajadorInfo.oficio ? trabajadorInfo.oficio.charAt(0).toUpperCase() + trabajadorInfo.oficio.slice(1) : 'Cargando...'}
          </Link>
            <small>Activo</small>
          </div>
        </section>
      </main>
      <div>
        <button onClick={toggleEditModal}>Editar Perfil</button>
      </div>
      
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Nuevo Servicio</h2>

            <form className="service-form" onSubmit={handleSubmit}>

              <label>Selecciona tu oficio</label>
              <select
                name="titulo"
                value={formData.titulo}
                onChange={handleChange}
              >
                <option value="">Seleccionar oficio</option>
                {oficios.map((oficio, index) => (
                  <option key={index} value={oficio}>
                    {oficio}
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

              <label>Selecciona tu oficio</label>
              <select
                name="oficio"
                value={editFormData.oficio}
                onChange={handleEditChange}
              >
                <option value="">Seleccionar oficio</option>
                {oficios.map((oficio, index) => (
                  <option key={index} value={oficio}>
                    {oficio}
                  </option>
                ))}
              </select>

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
  );
}