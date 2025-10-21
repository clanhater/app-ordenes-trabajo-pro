import { useState } from 'react'; // <-- Importar useState
import { Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Clientes from './pages/Clientes';
import Servicios from './pages/Servicios';
import Empleados from './pages/Empleados';
import NuevaOrden from './pages/NuevaOrden';
import VerOrdenes from './pages/VerOrdenes';

function App() {
  // Estado para controlar la visibilidad del sidebar en móviles
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="app-container">
      {/* Botón de menú "hamburguesa" solo visible en móviles */}
      <button className="menu-toggle" onClick={toggleSidebar}>
        &#9776; {/* Símbolo de hamburguesa */}
      </button>

      {/* El sidebar ahora tiene una clase condicional */}
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <nav>
          <h2>Menú</h2>
          {/* Al hacer clic en un enlace, cerramos el menú */}
          <ul onClick={closeSidebar}>
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/clientes">Clientes</Link></li>
            <li><Link to="/servicios">Servicios</Link></li>
            <li><Link to="/empleados">Empleados</Link></li>
            <hr />
            <li><Link to="/nueva-orden"><strong>Nueva Orden</strong></Link></li>
            <li><Link to="/ordenes">Ver Órdenes</Link></li>
          </ul>
        </nav>
      </aside>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/empleados" element={<Empleados />} />
          <Route path="/nueva-orden" element={<NuevaOrden />} />
          <Route path="/ordenes" element={<VerOrdenes />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;