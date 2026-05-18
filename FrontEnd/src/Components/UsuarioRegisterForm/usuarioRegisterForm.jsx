import './usuarioRegisterForm.css'
import { useState } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { registrarUsuario } from '../../Services/usuarioService'
import { toast } from 'react-toastify';

export default function UsuarioRegisterForm() {

    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        try {
            const data = { nombre, apellido, email, password };
            const response = await registrarUsuario(data);
            toast.success(response.message || "Registro exitoso");
            resetForm();
            navigate('/login', { state: { type: 'usuario' } });
        } catch (error) {
            setErrorMessage(error.message || "Ocurrió un error al registrar el usuario");
        }
    }

    const resetForm = () => {
        setNombre('');
        setApellido('');
        setEmail('');
        setPassword('');
    }

    return (
        <div className="user-registerContainer">
            <h2 className='user-titleForm'>Crear cuenta</h2>
            <p className="user-subTitleForm">Registrate como <span>usuario</span> en OficioYa</p>

            {errorMessage && (
                <div className="user-systemErrorMessage">
                    <p>{errorMessage}</p>
                </div>
            )}

            <form className="user-registerForm" onSubmit={handleSubmit} noValidate>
                <div className="user-inputContainer">
                    <label>Nombre</label>
                    <input type="text" placeholder='Ingresa tu nombre' value={nombre} onChange={(e) => setNombre(e.target.value)} />
                </div>

                <div className="user-inputContainer">
                    <label>Apellido</label>
                    <input type="text" placeholder='Ingresa tu apellido' value={apellido} onChange={(e) => setApellido(e.target.value)} />
                </div>

                <div className="user-inputContainer">
                    <label>Email</label>
                    <input type="email" placeholder='Ingresa tu email' value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div className="user-inputContainer">
                    <label>Contraseña</label>
                    <input type="password" placeholder='Ingresa tu contraseña' value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>

                <button type="submit" className='user-btnCreateAccount'>Registrarse</button>
            </form>

            <div className='user-redirect'>
                <p>¿Ya tienes cuenta? <Link to='/login' state={{ type: 'usuario' }}>Inicia Sesión</Link></p>
            </div>
        </div>
    )
};