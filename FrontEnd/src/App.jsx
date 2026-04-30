import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'
import Login from './pages/Login/Login'
import UsuarioRegisterForm from './Components/UsuarioRegisterForm/usuarioRegisterForm'
import TrabajadorRegisterForm from './Components/TrabajadorRegisterForm/trabajadorRegisterForm'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<TrabajadorRegisterForm />}></Route>
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}

export default App
