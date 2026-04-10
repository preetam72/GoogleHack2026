import { Outlet, NavLink } from 'react-router-dom';
import { Shield, Home, Search, BarChart3, AlertOctagon, BookOpen, Info } from 'lucide-react';
import AIAssistant from './AIAssistant';

export default function Layout() {
  return (
    <div className="app-container">
      {/* Top Navbar */}
      <nav className="top-navbar panel" style={{ borderRadius: '0', borderLeft: 'none', borderRight: 'none', borderTop: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', margin: '0 auto', width: '100%', maxWidth: '1200px', justifyContent: 'space-between' }}>
          
          <div className="navbar-brand">
            <Shield size={28} />
            <span className="logo-text">ScamShield AI</span>
          </div>
          
          <div className="navbar-links">
            <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
              <Home size={18} />
              <span>Home</span>
            </NavLink>
            <NavLink to="/scan" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Search size={18} />
              <span>Scanner</span>
            </NavLink>
            <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <BarChart3 size={18} />
              <span>Intelligence</span>
            </NavLink>
            <NavLink to="/report" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <AlertOctagon size={18} />
              <span>Report</span>
            </NavLink>
            <NavLink to="/learn" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <BookOpen size={18} />
              <span>Learn</span>
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Info size={18} />
              <span>About</span>
            </NavLink>
          </div>

          <div className="navbar-actions">
             <button className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', borderRadius: '6px' }}>
               Sign In
             </button>
          </div>
          
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        <section className="animate-fade-in" style={{ width: '100%' }}>
          <Outlet />
        </section>
      </main>

      <AIAssistant />
    </div>
  );
}
