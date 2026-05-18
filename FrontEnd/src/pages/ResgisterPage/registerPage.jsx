import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import UsuarioRegisterForm from '../../Components/UsuarioRegisterForm/usuarioRegisterForm';
import TrabajadorRegisterForm from '../../Components/TrabajadorRegisterForm/trabajadorRegisterForm';
import './registerPage.css';

export default function RegisterPage() {
    const location = useLocation();
    const [formType, setFormType] = useState(location.state?.type || 'usuario');

    return (
        <div className="register-page-container">
            <div className="unified-glass-panel">

                <div className="form-section">
                    {formType === 'usuario' ? (
                        <UsuarioRegisterForm />
                    ) : (
                        <TrabajadorRegisterForm />
                    )}
                </div>

                <div className="vertical-divider"></div>

                <div className="info-section">
                    <div className="toggle-header">
                        <h2>¡Bienvenido a OficioYa!</h2>
                        <p>Elegí el tipo de cuenta que mejor describe tu rol para comenzar</p>
                    </div>

                    <div className="toggle-options">
                        <div
                            className={`option-card-register ${formType === 'usuario' ? 'active' : ''}`}
                            onClick={() => setFormType('usuario')}
                        >
                            <div className="option-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                            </div>
                            <div className="option-info">
                                <h3>Usuario</h3>
                                <p>Buscá profesionales para resolver tus necesidades del hogar</p>
                            </div>
                            <div className="radio-indicator">
                                {formType === 'usuario' && <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                            </div>
                        </div>

                        <div
                            className={`option-card-register ${formType === 'trabajador' ? 'active' : ''}`}
                            onClick={() => setFormType('trabajador')}
                        >
                            <div className="option-icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 18a1 1 0 0 0 1 1h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2z" /><path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" /><path d="M4 15v-3a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v3" /></svg>
                            </div>
                            <div className="option-info">
                                <h3>Trabajador</h3>
                                <p>Ofrecé tus servicios y habilidades a quienes lo necesitan</p>
                            </div>
                            <div className="radio-indicator">
                                {formType === 'trabajador' && <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
