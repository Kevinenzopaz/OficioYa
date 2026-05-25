import './trabajadorLogin.css';
import { use, useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { loginTrabajador } from '../../Services/trabajadorService';

import { UserContext} from '../../context/trabajadorContext';


export default function TrabajadorLogin() {
     const {contextData,setContextData}=useContext(UserContext)
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const navigate = useNavigate(); 

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('');

        try {
            const data = { email, password };
            const result = await loginTrabajador(data);
            console.log(result);
            
            setContextData({
                id: result.usuario.id,
                email: result.usuario.email,
                rol: result.usuario.rol 
            });

            navigate('/trabajadorProfile');
        } catch (error) {
            setErrorMessage(error.message || 'Ocurrió un error al iniciar sesión');
        }
    };

    return (
        <div className='worker-loginContainer'>
            <h2 className='worker-titleForm'>Iniciar Sesión</h2>
            <p className='worker-subTitleForm'>Inicia sesión como <span>trabajador</span> en OficioYa</p>

            {errorMessage && (
                <div className="worker-systemErrorMessage">
                    <p>{errorMessage}</p>
                </div>
            )}

            <form className="worker-loginForm" onSubmit={handleSubmit} noValidate>
                <div className="worker-inputContainer">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder='Ingresa tu email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="worker-inputContainer">
                    <label>Contraseña</label>
                    <input
                        type="password"
                        placeholder='Ingresa tu contraseña'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit" className='worker-btnSignIn'>Ingresar</button>
            </form>

            <div className='worker-redirect'>
                <p>¿No tienes cuenta? <Link to='/' state={{ type: 'trabajador' }}>Registrate</Link></p>
            </div>
        </div>
    );
}