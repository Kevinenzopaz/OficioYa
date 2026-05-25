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
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute';
import UserProfile from './pages/UserProfile/userProfile';
import FormularioContratacion from './pages/FormularioContratacion/FormularioContratacion';
import Contrato from './pages/Contrato/contrato';
function App() {

  return (
    <>
      <TrabajadorNavbar />
      <Routes>
        {/* Rutas Públicas (No requieren login) */}
        <Route path="/" element={<RegisterPage />}></Route>
        <Route path="/login" element={<Login />}></Route>

        {/* Rutas Privadas (Requieren login obligatorio) */}
        <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>}></Route>
        <Route path="/trabajadorProfile" element={<ProtectedRoute><TrabajadorProfile /></ProtectedRoute>} />
        <Route path="/trabajador/:id/servicios/:oficio" element={<ProtectedRoute><ServiciosTrabajador /></ProtectedRoute>} />
        <Route path="/perfil-publico/:id" element={<ProtectedRoute><PerfilPublico /></ProtectedRoute>} />
        <Route path="/buscar" element={<ProtectedRoute><BuscarOficio /></ProtectedRoute>} />
        <Route path="/userProfile" element={<ProtectedRoute><UserProfile /></ProtectedRoute>} />
        <Route path="/contratar/:id" element={<ProtectedRoute><FormularioContratacion /></ProtectedRoute>} />
        <Route path="/gestion-contrato/:id" element={<ProtectedRoute><Contrato /></ProtectedRoute>} />
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </>
  )
}

export default App
