import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'
import TrabajadorLogin from './Components/TrabajadorLogin/trabajadorLogin'
import UsuarioLogin from './Components/UsuarioLogin/usuarioLogin'
import RegisterPage from './pages/ResgisterPage/registerPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/register" element={<RegisterPage />}></Route>
        <Route path="/login" element={<TrabajadorLogin />}></Route>
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}

export default App
