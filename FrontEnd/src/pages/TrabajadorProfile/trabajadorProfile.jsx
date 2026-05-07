import React, { useState, useEffect } from 'react';
import './trabajadorProfile.css';
import obtenerOficios from '../../Services/oficioService.js';
import { crearServicio } from '../../Services/servicioService.js';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

export default function TrabajadorProfile() {
  const [showModal, setShowModal] = useState(false);
  const [oficios, setOficios] = useState([]);

  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: ''
  });

  //Simular Datos del trabajador logueado
  const [trabajadorData, setTrabajadorData] = useState({
    nombre: "Juan",
    apellido: "Pérez",
    oficio: "electricista" 
  });
  // mas que nada porque no esta conectado el jwt al contexto global de react  
  const trabajadorId = 123;

  const toggleModal = () => {
    setShowModal(!showModal);
  };

  useEffect(() => {
    const fetchOficios = async () => {
      try {
        const data = await obtenerOficios();
        setOficios(data);
      } catch (error) {
        console.error(error);
        toast.error("Error al cargar los oficios");
      }
    };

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
          <h2>{trabajadorData.nombre} {trabajadorData.apellido}</h2>
          <Link 
              to={`/trabajador/${trabajadorId}/servicios`} 
              className="trabajador-badge-oficio"
              style={{ textDecoration: 'none', color: 'inherit' }}
          >
            {trabajadorData.oficio.charAt(0).toUpperCase() + trabajadorData.oficio.slice(1)}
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
            <span>Electricista</span>
            <small>Activo</small>
          </div>
        </section>
      </main>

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
    </div>
  );
}