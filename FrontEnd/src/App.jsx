import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import './App.css'
import Login from './pages/Login/Login'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
   <Route path="/login" element={<Login />}></Route>
   </Routes>
    </>
  )
}

export default App
