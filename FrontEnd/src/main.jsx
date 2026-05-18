import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";

import './index.css'
import App from './App.jsx'
import { UserContextProvider } from './context/trabajadorContext.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <BrowserRouter>
    <UserContextProvider>
      <App />
      </UserContextProvider>
    </BrowserRouter>
    
  </StrictMode>
)