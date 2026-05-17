import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'
import Login from './pages/Login/Login';
import RegisterPage from './pages/ResgisterPage/registerPage'
import Home from './pages/Home/home'
import TrabajadorProfile from './pages/TrabajadorProfile/trabajadorProfile';
import ServiciosTrabajador from './pages/ServiciosTrabajador/ServiciosTrabajador';
import PerfilPublico from './pages/PerfilPublico/PerfilPublico';
import BuscarOficio from './pages/BuscarOficio/buscarOficio';
import TrabajadorNavbar from './Components/TrabajadorNavbar/TrabajadorNavbar';
function App() {

  return (
    <>
      <TrabajadorNavbar />
      <Routes>
        <Route path="/" element={<RegisterPage />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/home" element={<Home />}></Route>
        <Route path="/trabajadorProfile" element={<TrabajadorProfile />}></Route>
        <Route path="/trabajador/:id/servicios/:oficio" element={<ServiciosTrabajador />} />
        <Route path="/perfil-publico/:id" element={<PerfilPublico />} />
        <Route path="/buscar" element={<BuscarOficio />} />
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}

export default App
