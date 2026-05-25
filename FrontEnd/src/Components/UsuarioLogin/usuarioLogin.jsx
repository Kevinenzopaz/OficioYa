import './usuarioLogin.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { loginUsuario } from '../../Services/usuarioService';
import { useContext } from 'react';
import { UserContext } from '../../context/trabajadorContext';

export default function UsuarioLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [emptyFields, setEmptyFields] = useState([]);
    const { setContextData } = useContext(UserContext);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');
        setEmptyFields([]);

        const currentEmptyFields = [];
        if (!email.trim()) currentEmptyFields.push('email');
        if (!password.trim()) currentEmptyFields.push('password');

        if (currentEmptyFields.length > 0) {
            setEmptyFields(currentEmptyFields);
            setErrorMessage('Todos los campos son obligatorios');
            return;
        }

        try {
            const data = { email, password };
            const response = await loginUsuario(data);
            console.log(response);
         
            localStorage.setItem("id", response.usuario.id);
         
            setContextData({
                id: response.usuario.id,
                email: response.usuario.email,
                rol: response.usuario.rol 
            })
            
            navigate('/home');
        } catch (error) {
            setErrorMessage(error.message || 'Ocurrio un error al iniciar sesión');
        }
    }

    return (
        <div className='user-loginContainer'>
            <h2 className='user-titleForm'>Iniciar Sesión</h2>
            <p className='user-subTitleForm'>Inicia sesión como <span>usuario</span> en OficioYa</p>

            {errorMessage && (
                <div className="user-systemErrorMessage">
                    <p>{errorMessage}</p>
                </div>
            )}

            <form className="user-loginForm" onSubmit={handleSubmit} noValidate>
                <div className="user-inputContainer">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder='Ingresa tu email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={emptyFields.includes('email') ? 'input-error' : ''}
                    />
                </div>

                <div className="user-inputContainer">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        placeholder='Ingresa tu contraseña'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={emptyFields.includes('password') ? 'input-error' : ''}
                    />
                </div>


                <button type="submit" className='user-btnSignIn'>Ingresar</button>
            </form>

            <div className='user-redirect'>
                <p>¿No tienes cuenta? <Link to='/' state={{ type: 'usuario' }}>Registrate</Link></p>
            </div>
        </div>
    );
}