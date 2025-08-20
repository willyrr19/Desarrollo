import { Link, Outlet, useLocation } from 'react-router-dom';

function Layout() {
  const location = useLocation();
  
  const getTitle = () => {
    switch (location.pathname) {
      case '/':
        return 'Home';
      case '/FormularioRegistro':
        return 'FormularioRegistro';
      case '/StudentList':
        return 'Listado de Estudiantes';
      case '/Calculadora':
        return 'Calculadora';
    }
  };

  const getIcon = () => {
    switch (location.pathname) {
      case '/':
        return 'bi bi-house-door-fill';
// icono más acorde con registro
      case './pages/StudentList':
        return 'bi bi-people'; // icono para listado de estudiantes
      case './pages/FormularioRegistro':
        return 'bi bi-box-arrow-in-right';
      case './pages/Calculadora':
        return 'bi bi-people-fill';
      default:
        return 'bi bi-journal-richtext';
    }
  };
  


  return (
    <div className="d-flex" style={{ minHeight: '100vh' }}>
      
      {/* Sidebar */}
      <aside 
        className="sidebar text-white p-0 vh-100 shadow-lg"
        style={{
          background: 'linear-gradient(180deg, #2c3e50, #34495e)',
          width: '280px'
        }}
      >
        <div className="p-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h5 className="mb-1 fw-bold d-flex align-items-center">
            <i className="bi bi-mortarboard-fill me-2 text-warning"></i>
            Dashboard
          </h5>
          <small className="text-muted">Sistema Académico</small>
        </div>

        <nav className="nav flex-column p-3">
          <Link to="/home" className={`nav-link text-white rounded-3 mb-1 px-3 py-3 d-flex align-items-center ${location.pathname === '/home' ? 'bg-primary' : ''}`}>
            <i className="bi bi-house-door-fill me-3"></i>Home
          </Link>
          <Link to="/FormularioRegistro" className={`nav-link text-white rounded-3 mb-1 px-3 py-3 d-flex align-items-center ${location.pathname === '/FormularioRegistro' ? 'bg-primary' : ''}`}>
            <i className="bi bi-clipboard-plus me-3"></i>Formulario de Registro
          </Link>
          <Link to="/StudentList" className={`nav-link text-white rounded-3 mb-1 px-3 py-3 d-flex align-items-center ${location.pathname === '/StudentList' ? 'bg-primary' : ''}`}>
            <i className="bi bi-people me-3"></i>Listado de Estudiantes
          </Link>
          <Link to="/Calculadora" className={`nav-link text-white rounded-3 mb-1 px-3 py-3 d-flex align-items-center ${location.pathname === '/Calculadora' ? 'bg-primary' : ''}`}>
            <i className="bi bi-people-fill me-3"></i>Calculadora
          </Link>
        </nav>
      </aside>

      {/* Contenedor principal */}
      <div className="flex-grow-1 p-0" style={{ backgroundColor: '#f8f9fa' }}>
        <header className="d-flex justify-content-between align-items-center p-4 bg-white shadow-sm">
          <div className="d-flex align-items-center">
            <i className={`${getIcon()} text-primary me-3 fs-4`}></i>
            <div>
              <h4 className="fw-bold m-0">{getTitle()}</h4>
              <small className="text-muted"></small>
            </div>
          </div>
          
          <div className="user-badge bg-warning text-dark fw-bold px-3 py-2 rounded-pill">
            WR
          </div>
        </header>
        
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Layout;