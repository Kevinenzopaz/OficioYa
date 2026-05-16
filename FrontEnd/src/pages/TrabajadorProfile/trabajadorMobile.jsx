import React, { useState, useEffect } from 'react';
import './trabajadorMobile.css';
import obtenerOficios from '../../Services/oficioService.js';
import { crearServicio } from '../../Services/servicioService.js';
import { obtenerTrabajadorActual, actualizarTrabajador } from '../../Services/trabajadorService.js';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from "react-icons/fa";
import { FaCog } from "react-icons/fa";
import { FiHome } from "react-icons/fi";
import { FiBriefcase } from "react-icons/fi";
import { FaUser } from "react-icons/fa";
export default function TrabajadorMobile() {
  // --- Estados de la Lógica Proporcionada ---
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
  const [activeTab, setActiveTab] = useState('servicios');

  // --- Handlers de UI ---
  const toggleModal = () => setShowModal(!showModal);
  const toggleEditModal = () => setShowEditModal(!showEditModal);

  const handleCancelEdit = () => {
    setEditFormData({
      nombre: trabajadorInfo.nombre,
      apellido: trabajadorInfo.apellido,
      email: trabajadorInfo.email,
      oficio: trabajadorInfo.oficio
    });
    toggleEditModal();
  };

  // --- Handlers de Cambio de Input ---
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

  // --- Lógica de API (Simulada/Estructura) ---
  const handleEditSubmit = async (e) => {
    e.preventDefault();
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
      // await actualizarTrabajador(trabajadorId, editFormData);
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
      // await crearServicio(payload);
      toast.success("Servicio publicado correctamente");
      setShowModal(false);
      setFormData({ titulo: '', descripcion: '' });
    } catch (error) {
      console.error(error);
      toast.error(error.message || "Error al crear el servicio");
    }
  };

  useEffect(() => {
    // Simulación de carga inicial basada en la lógica del usuario
    const fetchInitialData = async () => {
      try {
        // const data = await obtenerTrabajadorActual();
        // setTrabajadorInfo({...});
        // setOficios(await obtenerOficios());
      } catch (err) { console.error(err); }
    };
    fetchInitialData();
  }, []);

  return (
    <div className="mobile-profile-container">
      {/* App Bar */}
      <header className="app-bar">
        <FaArrowLeft className="material-icons"  />
        <h1>Profile</h1>
        <FaCog  className="material-icons" />
      </header>

      {/* Hero Section */}
      <section className="profile-hero">
        <div className="avatar-wrapper">
          <div className="avatar-placeholder">
            <span className="material-icons">Nigga</span>
          </div>
          <div className="status-badge">
            <span className="material-icons">verified</span>
          </div>
        </div>
        <h2 className="profile-name">{trabajadorInfo.nombre} {trabajadorInfo.apellido}</h2>
        <p className="profile-email">{trabajadorInfo.email}</p>
        <button className="btn-edit-profile" onClick={toggleEditModal}>
          <span className="material-icons"></span>
          Editar perfil
        </button>
      </section>

      {/* Tabs */}
      <nav className="tab-nav">
        <button 
          className={`tab-item ${activeTab === 'servicios' ? 'active' : ''}`}
          onClick={() => setActiveTab('servicios')}
        >
          Servicios
        </button>
        <button 
          className={`tab-item ${activeTab === 'sobremi' ? 'active' : ''}`}
          onClick={() => setActiveTab('sobremi')}
        >
          Sobre Mi
        </button>
        <button 
          className={`tab-item ${activeTab === 'ejemplo' ? 'active' : ''}`}
          onClick={() => setActiveTab('ejemplo')}
        >
          Ejemplo
        </button>
      </nav>

      {/* Listado de Servicios */}
      <section className="content-area">
        {activeTab === 'servicios' && (
          <div className="services-list">
            <button className="btn-add-service" onClick={toggleModal}>
              <span className="material-icons"></span>
              Publicar Nuevo Servicio
            </button>
            
            {/* Mapeo de ejemplo de servicios */}
            {['Electricista', 'Gasista', 'Plomero'].map((s, i) => (
              <div key={i} className="service-card-gradient">
                <div className="service-content">
                  <span className="material-icons">bolt</span>
                  <span className="service-title">{s}</span>
                </div>
                <span className="material-icons">ccg</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Modal Edición de Perfil */}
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
              <select name="oficio" value={editFormData.oficio} onChange={handleEditChange}>
                <option value="">Seleccione Oficio</option>
                {oficios.map(o => <option key={o._id} value={o._id}>{o.nombre}</option>)}
              </select>
              <div className="modal-actions">
                <button type="button" onClick={handleCancelEdit}>Cancelar</button>
                <button type="submit" className="btn-save">Guardar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Crear Servicio */}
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
              <textarea 
                name="descripcion" 
                placeholder="Descripción" 
                value={formData.descripcion} 
                onChange={handleChange} 
              />
              <div className="modal-actions">
                <button type="button" onClick={toggleModal}>Cancelar</button>
                <button type="submit" className="btn-save">Publicar</button>
              </div>
            </form>
          </div>
        </div>
      )}

     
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
};

