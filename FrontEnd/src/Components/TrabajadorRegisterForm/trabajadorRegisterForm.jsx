
import './trabajadorRegisterForm.css'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { crearTrabajador } from '../../Services/trabajadorService'
import { toast } from 'react-toastify';
import getOficios from '../../Services/oficioService';

export default function TrabajadorRegisterForm() {

    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [oficio, setOficio] = useState('');
    const [errorMessage, setErrorMessage] = useState('')
    const [oficiosDisponibles, setOficiosDisponibles] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        const cargarOficios = async () => {
            try {
                const data = await getOficios();
                setOficiosDisponibles(data);
            } catch (error) {
                console.error('Error al cargar oficios:', error);
            }
        };
        cargarOficios();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage('')

        try {
            const data = { nombre, apellido, email, password, oficio };
            const response = await crearTrabajador(data);
            toast.success(response.message || 'Trabajador registrado exitosamente');
            resetForm();
            navigate('/login', { state: { type: 'trabajador' } });
        } catch (error) {
            setErrorMessage(error.message || 'Ocurrio un error al registrar el trabajador')
        }
    }

    const resetForm = () => {
        setNombre('');
        setApellido('');
        setEmail('');
        setPassword('');
        setOficio('');
    }

    return (
        <div className='worker-registerContainer'>
            <h2 className='worker-titleForm'>Crear cuenta</h2>
            <p className='worker-subTitleForm'>Registrate como <span>trabajador</span> en OficioYa</p>

            {errorMessage && (
                <div className="worker-systemErrorMessage">
                    <p>{errorMessage}</p>
                </div>
            )}

            <form className="worker-registerForm" onSubmit={handleSubmit} noValidate>
                <div className="worker-inputContainer">
                    <label>Nombre</label>
                    <input type="text" placeholder='Ingresa tu nombre' value={nombre} onChange={(e) => setNombre(e.target.value)} />
                </div>

                <div className="worker-inputContainer">
                    <label>Apellido</label>
                    <input type="text" placeholder='Ingresa tu apellido' value={apellido} onChange={(e) => setApellido(e.target.value)} />
                </div>

                <div className="worker-inputContainer">
                    <label>Oficio</label>
                    <select value={oficio} onChange={(e) => setOficio(e.target.value)}>
                        <option value="">Seleccioná tu oficio</option>
                        {oficiosDisponibles.map((ofi) => (
                            <option key={ofi._id} value={ofi.titulo}>{ofi.titulo.charAt(0).toUpperCase() + ofi.titulo.slice(1)}</option>
                        ))}
                    </select>
                </div>

                <div className="worker-inputContainer">
                    <label>Email</label>
                    <input type="email" placeholder='Ingresa tu email' value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div className="worker-inputContainer">
                    <label>Contraseña</label>
                    <input type="password" placeholder='Ingresa tu contraseña' value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>


                <button type="submit" className='worker-btnCreateAccount'>Registrarse</button>
            </form>

            <div className='worker-redirect'>
                <p>¿Ya tienes cuenta? <Link to='/login' state={{ type: 'trabajador' }}>Inicia Sesión</Link></p>
            </div>
        </div>
    );
}
