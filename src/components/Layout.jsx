import { Outlet, NavLink } from 'react-router-dom';
import { Shield, Home, Search, AlertOctagon, BarChart3, MessageSquareText, BookOpen, Cpu, Info } from 'lucide-react';
import AIAssistant from './AIAssistant';

export default function Layout() {
  return (
    <div className="app-container">
      {/* Top Navbar */}
      <nav className="top-navbar panel">
        <div className="navbar-brand">
          <Shield className="text-gradient" size={28} />
          <span className="logo-text text-gradient">ScamShield AI</span>
        </div>
        
        <div className="navbar-links">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
            <Home size={18} className="nav-icon" />
            <span>Overview</span>
          </NavLink>
          <NavLink to="/scan" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Search size={18} className="nav-icon" />
            <span>Scanner</span>
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <BarChart3 size={18} className="nav-icon" />
            <span>Intelligence</span>
          </NavLink>
          <NavLink to="/report" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <AlertOctagon size={18} className="nav-icon" />
            <span>Report</span>
          </NavLink>
          
          <div className="nav-divider"></div>
          
          <NavLink to="/learn" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <BookOpen size={18} className="nav-icon" />
            <span>Learn Scams</span>
          </NavLink>
          <NavLink to="/how-it-works" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Cpu size={18} className="nav-icon" />
            <span>Architecture</span>
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Info size={18} className="nav-icon" />
            <span>About</span>
          </NavLink>
        </div>

        <div className="navbar-actions">
           <div className="status-badge" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--status-safe)', background: 'var(--status-safe-bg)', padding: '0.4rem 0.8rem', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
             <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--status-safe)', boxShadow: '0 0 8px var(--status-safe)' }}></div> System Secure
           </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        <section className="page-content animate-fade-in">
          <Outlet />
        </section>
      </main>

      <AIAssistant />
    </div>
  );
}
