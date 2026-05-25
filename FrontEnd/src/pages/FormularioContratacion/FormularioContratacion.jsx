import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { obtenerTrabajadorPorId } from '../../Services/trabajadorService';
import { crearContrato } from '../../Services/contratoService';
import './FormularioContratacion.css';

export default function FormularioContratacion() {
    const { id } = useParams(); 
    const navigate = useNavigate();
    const location = useLocation();
    
    const oficioSeleccionado = location.state?.oficio || 'Servicio'; 

    const [trabajador, setTrabajador] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    
    const [emptyFields, setEmptyFields] = useState([]);
    
    const [formData, setFormData] = useState({
        titulo: '',
        descripcion: '',
        telefono: '',
        ubicacion: '',
        fotosBase64: [] 
    });

    useEffect(() => {
        const fetchTrabajador = async () => {
            try {
                const data = await obtenerTrabajadorPorId(id);
                setTrabajador(data);
            } catch (error) {
                toast.error("Error al cargar datos del profesional");
                navigate(-1);
            }
        };
        fetchTrabajador();
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        
        if (value.startsWith(' ')) {
            value = value.trimStart();
        }
        
        if (value.includes('  ')) {
            return; 
        }

        if (name === 'telefono') {
            if (value.length > 18) return;
            if (value.includes('  ')) return;
            if (!/^\+?[0-9\s]*$/.test(value)) {
                return; 
            }
        }

        if (emptyFields.includes(name)) {
            setEmptyFields(emptyFields.filter(field => field !== name));
        }

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleRemoveImage = (indexToRemove) => {
        setFormData(prev => ({
            ...prev,
            fotosBase64: prev.fotosBase64.filter((_, index) => index !== indexToRemove)
        }));
    };

    const onDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const processFiles = (files) => {
        const validFiles = Array.from(files).filter(file => {
            if (!file.type.startsWith('image/')) {
                toast.warning('Solo se permiten imágenes');
                return false;
            }
            if (file.size > 2 * 1024 * 1024) {
                toast.warning(`La imagen ${file.name} supera los 2MB`);
                return false;
            }
            return true;
        });

        validFiles.forEach(file => {
            const reader = new FileReader();
            reader.onload = (event) => {
                setFormData(prev => ({
                    ...prev,
                    fotosBase64: [...prev.fotosBase64, event.target.result]
                }));
            };
            reader.readAsDataURL(file);
        });
    };

    const onDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processFiles(e.dataTransfer.files);
        }
    };

    const onFileInputClick = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            processFiles(e.target.files);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setEmptyFields([]); 

        const currentEmptyFields = [];
        if (!formData.titulo.trim()) currentEmptyFields.push('titulo');
        if (!formData.descripcion.trim()) currentEmptyFields.push('descripcion');
        if (!formData.telefono.trim()) currentEmptyFields.push('telefono');
        if (!formData.ubicacion.trim()) currentEmptyFields.push('ubicacion');

        if (currentEmptyFields.length > 0) {
            setEmptyFields(currentEmptyFields);
            return toast.warning("Complete los campos obligatorios");
        }

        try {
            const payload = {
                trabajadorId: id,
                servicioTitulo: oficioSeleccionado,
                titulo: formData.titulo,
                descripcion: formData.descripcion,
                telefono: formData.telefono,
                ubicacion: formData.ubicacion,
                fotos: formData.fotosBase64 
            };

            await crearContrato(payload);
            toast.success("Solicitud de contratación enviada correctamente");
            navigate('/home'); 
        } catch (error) {
            toast.error(error.message || "Error al enviar la solicitud");
        }
    };

    if (!trabajador) return <div style={{textAlign:'center', marginTop:'50px'}}>Cargando...</div>;

    return (
        <div className="contratacion-container">
            <div className="contratacion-content">
                
                <div className="worker-header-card">
                    <div className="worker-avatar">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                    </div>
                    <div className="worker-info">
                        <h3>{trabajador.nombre} {trabajador.apellido}</h3>
                        <p>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
                            {oficioSeleccionado}
                        </p>
                    </div>
                </div>

                <div className="form-card">
                    <h1 className="form-title">Formulario de Contratación</h1>
                    <p className="form-subtitle">Complete los detalles técnicos para iniciar la orden de servicio.</p>

                    <form onSubmit={handleSubmit} noValidate>
                        <div className="form-group">
                            <label>
                                Título de la tarea 
                                <span className="required-asterisk">(*)</span>
                            </label>
                            <input 
                                type="text" 
                                name="titulo"
                                className={`form-input ${emptyFields.includes('titulo') ? 'input-error' : ''}`}
                                placeholder="Ej: Remodelación panel principal cocina" 
                                value={formData.titulo}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                Descripción detallada 
                                <span className="required-asterisk">(*)</span>
                            </label>
                            <textarea 
                                name="descripcion"
                                className={`form-input ${emptyFields.includes('descripcion') ? 'input-error' : ''}`}
                                placeholder="Describa el trabajo solicitado, incluyendo especificaciones de materiales o requerimientos especiales..."
                                value={formData.descripcion}
                                onChange={handleInputChange}
                            ></textarea>
                        </div>

                        <div className="form-group">
                            <label>
                                Teléfono de contacto 
                                <span className="required-asterisk">(*)</span>
                            </label>
                            <input 
                                type="text" 
                                name="telefono"
                                className={`form-input ${emptyFields.includes('telefono') ? 'input-error' : ''}`}
                                placeholder="📞 +54 11 0000 0000" 
                                value={formData.telefono}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>
                                Ubicación (Barrio, Ciudad) 
                                <span className="required-asterisk">(*)</span>
                            </label>
                            <input 
                                type="text" 
                                name="ubicacion"
                                className={`form-input ${emptyFields.includes('ubicacion') ? 'input-error' : ''}`}
                                placeholder="📍 Ej: Palermo Soho, CABA" 
                                value={formData.ubicacion}
                                onChange={handleInputChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>Fotos de referencia (Opcional)</label>
                            <div 
                                className={`drag-drop-zone ${isDragging ? 'dragging' : ''}`}
                                onDragOver={onDragOver}
                                onDragLeave={onDragLeave}
                                onDrop={onDrop}
                                onClick={() => document.getElementById('fileInput').click()}
                            >
                                <div className="upload-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                </div>
                                <div>
                                    <p className="drag-text">Arrastra tus fotos aquí o haz clic para subir</p>
                                    <p className="drag-subtext">PNG, JPG hasta 2MB por archivo</p>
                                </div>
                                <input 
                                    type="file" 
                                    id="fileInput" 
                                    style={{display: 'none'}} 
                                    multiple 
                                    accept="image/png, image/jpeg"
                                    onChange={onFileInputClick}
                                />
                            </div>
                            
                            {formData.fotosBase64.length > 0 && (
                                <div className="preview-container">
                                    {formData.fotosBase64.map((src, idx) => (
                                        <div key={idx} className="preview-image-wrapper">
                                            <img src={src} alt="Preview" className="img-preview" />
                                            <button 
                                                type="button" 
                                                className="btn-remove-image" 
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleRemoveImage(idx);
                                                }}
                                                title="Eliminar imagen"
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                                </svg>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn-primary">
                                Enviar Contrato
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                            </button>
                            <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
                                Cancelar
                            </button>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    );
}