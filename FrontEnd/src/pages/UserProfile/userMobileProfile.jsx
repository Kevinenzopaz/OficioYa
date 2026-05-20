import { useState, useContext,useEffect } from 'react';
import { UserContext } from '../../context/trabajadorContext'; 
import './userMobileProfile.css';
import { getUsuario } from '../../Services/usuarioService';

export default function UserMobileProfile(){
const [usuario, setUsuario] = useState();
  const [activeTab, setActiveTab] = useState('pendientes');
 const { contextData, setContextData } = useContext(UserContext);

 
  useEffect(() => {
        const userData = async () => {
            try {
                const data = await getUsuario();
                setUsuario(data)
                console.log(data)
            } catch (error) {
                console.error("Error al obtener los datos del usuario", error);
            }
        };
        userData();
    }, []);


  

  const contratos = {
    pendientes: [
      { id: 1, titulo: 'Instalación Eléctrica', pro: 'Ing. Carlos Ruiz', fecha: '24 Mayo, 2024', status: 'PENDIENTE', icon: 'bolt' },
      { id: 2, titulo: 'Revisión Tuberías', pro: 'Mario Fontanero', fecha: '28 Mayo, 2024', status: 'PENDIENTE', icon: 'edit' },
    ],
    aceptados: [],
    rechazados: []
  };

  const tabs = [
    { id: 'pendientes', label: 'Pendientes' },
    { id: 'aceptados', label: 'Aceptados' },
    { id: 'rechazados', label: 'Rechazados' }
  ];

  return (
    <div className="user-mobile-profile">
   

      <main className="mobile-content">
        {/* Profile Card */}
        <section className="profile-hero-card">
          <div className="avatar-container">
            {/*<img src={usuario.avatar} alt={userData.nombre} className="user-avatar" />*/}
          
          </div>
          <h2 className="user-name">
  {usuario?.nombre} {usuario?.apellido}
</h2>
          
          <div className="user-stats">
            <span className="material-icons star">star</span>
            <strong>{4.7}</strong>
            
          </div>
          <button className="btn-edit-profile">
       
            Editar Perfil
          </button>
        </section>

        {/* Contract Management */}
        <section className="contracts-section">
          <h3 className="section-title">Gestión de Contratos</h3>
          
          <nav className="tab-navigation">
            {tabs.map(tab => (
              <button 
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="contracts-list">
            {contratos[activeTab].length > 0 ? (
              contratos[activeTab].map(contrato => (
                <div key={contrato.id} className="contract-card">
                  <div className="card-top">
                    <span className="status-label">{contrato.status}</span>
                    
                  </div>
                  <div className="card-body">
                    <h4 className="contract-title">{contrato.titulo}</h4>
                    <p className="pro-name">Profesional: {contrato.pro}</p>
                  </div>
                  <div className="card-footer">
                    <div className="date-info">
                      <span className="material-icons">calendar_today</span>
                      <span>{contrato.fecha}</span>
                    </div>
                    <span className="material-icons arrow">chevron_right</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">No hay contratos {activeTab}.</div>
            )}
          </div>
        </section>
      </main>

     
    </div>
  );
};

