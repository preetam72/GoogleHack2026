import { useState } from 'react';
import { Shield, ScanSearch, AlertTriangle, ShieldCheck, Globe, ArrowRight, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [messageVal, setMessageVal] = useState('');
  const [urlVal, setUrlVal] = useState('');
  const [platformVal, setPlatformVal] = useState('Unknown Channel');
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '900px', margin: '4rem auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {/* Hero Badge */}
      <div className="animate-fade-in" style={{ 
        display: 'inline-flex', 
        alignItems: 'center', 
        gap: '0.5rem', 
        padding: '0.5rem 1rem', 
        borderRadius: '20px', 
        background: 'rgba(255, 107, 0, 0.1)', 
        border: '1px solid rgba(255, 107, 0, 0.2)',
        color: 'var(--accent-cyan)',
        fontSize: '0.875rem',
        fontWeight: 600,
        marginBottom: '2rem',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
      }}>
        <Shield size={16} /> Enterprise-Grade Threat Intelligence
      </div>

      <h1 className="animate-fade-in" style={{ 
        fontSize: '4.5rem', 
        fontWeight: 800, 
        marginBottom: '1.5rem', 
        lineHeight: 1.1,
        textAlign: 'center',
        letterSpacing: '-0.03em',
        color: 'var(--text-main)',
        animationDelay: '0.1s'
      }}>
        Stop Digital Scams<br/>
        <span className="text-gradient">Before They Happen</span>
      </h1>
      
      <p className="animate-fade-in" style={{ 
        fontSize: '1.25rem', 
        color: 'var(--text-muted)', 
        marginBottom: '3rem', 
        maxWidth: '650px', 
        textAlign: 'center',
        lineHeight: 1.6,
        animationDelay: '0.2s'
      }}>
        Leverage advanced AI point-in-time analysis to detect phishing, social engineering, and malicious payloads across any text or URL instantly.
      </p>

      {/* Main Scanning Interface */}
      <div className="panel animate-fade-in" style={{ 
        width: '100%', 
        padding: '3rem', 
        position: 'relative',
        animationDelay: '0.3s'
      }}>
        <form onSubmit={(e) => {
          e.preventDefault();
          const combined = [messageVal, urlVal].filter(Boolean).join('\n\nURL: ');
          if (combined.trim()) {
            navigate('/scan', { state: { contentToScan: combined, platformChannel: platformVal } });
          }
        }} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="home-platform" style={{ color: 'var(--accent-cyan)', fontSize: '0.95rem', fontWeight: 600 }}>
              Communication Platform
            </label>
            <select 
              id="home-platform"
              className="input-field"
              value={platformVal}
              onChange={(e) => setPlatformVal(e.target.value)}
              style={{ padding: '1rem', cursor: 'pointer', appearance: 'none', fontWeight: 600 }}
            >
              <option value="Unknown Channel">Auto-Detect / Unknown</option>
              <option value="SMS / Text Message">SMS / Text Message</option>
              <option value="Email">Email</option>
              <option value="Website / URL">Website / URL</option>
              <option value="Social Media">Social Media</option>
            </select>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="home-message" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', fontSize: '0.95rem', fontWeight: 600 }}>
              <Globe size={16} color="var(--accent-cyan)" />
              Suspicious Message Content
            </label>
            <textarea 
              id="home-message"
              className="input-field" 
              placeholder="Paste suspicious SMS, Email body, or social media text here..."
              rows={4}
              value={messageVal}
              onChange={(e) => setMessageVal(e.target.value)}
              style={{ resize: 'vertical', fontSize: '1rem', lineHeight: 1.5, padding: '1.25rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="home-url" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', fontSize: '0.95rem', fontWeight: 600 }}>
              Suspicious Link / URL
            </label>
            <input 
              type="url"
              id="home-url"
              className="input-field" 
              placeholder="e.g. https://secure-update-verify.com"
              value={urlVal}
              onChange={(e) => setUrlVal(e.target.value)}
              style={{ fontSize: '1rem', padding: '1.25rem' }}
            />
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ 
              padding: '1.25rem', 
              fontSize: '1.1rem',
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              letterSpacing: '0.1em',
              marginTop: '0.5rem'
            }}
          >
            <ScanSearch size={22} />
            Scan for Scams with AI
          </button>
        </form>
      </div>

      {/* Feature Highlights section */}
      <div className="animate-fade-in" style={{ 
        marginTop: '5rem', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '2rem', 
        width: '100%',
        textAlign: 'center',
        animationDelay: '0.4s'
      }}>
        <div className="hover-elevate panel" style={{ padding: '2rem', borderTop: '4px solid var(--status-safe)' }}>
          <div style={{ background: 'var(--status-safe-bg)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
             <ShieldCheck size={32} color="var(--status-safe)" />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', fontWeight: 700, color: 'var(--text-main)' }}>AI Scam Detection</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>Identify novel phishing patterns instantly using our advanced heuristic verification models.</p>
        </div>
        <div className="hover-elevate panel" style={{ padding: '2rem', borderTop: '4px solid var(--accent-cyan)' }}>
          <div style={{ background: 'rgba(255, 107, 0, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
             <Globe size={32} color="var(--accent-cyan)" />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', fontWeight: 700, color: 'var(--text-main)' }}>Multi-Channel Protection</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>Scan SMS payloads, raw email headers, and website URIs seamlessly from one interface.</p>
        </div>
        <div className="hover-elevate panel" style={{ padding: '2rem', borderTop: '4px solid var(--accent-blue)' }}>
          <div style={{ background: 'rgba(255, 157, 0, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
            <Activity size={32} color="var(--accent-blue)" />
          </div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem', fontWeight: 700, color: 'var(--text-main)' }}>Threat Intelligence Dashboard</h3>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>Monitor real-time Community Scam Reporting streams via the global cybersecurity tracking map.</p>
        </div>
      </div>

      {/* Live Statistics */}
      <div className="animate-fade-in" style={{
        marginTop: '5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: '4rem',
        width: '100%',
        padding: '3.5rem',
        background: 'var(--bg-deep)',
        borderRadius: '16px',
        border: '1px solid var(--border-subtle)',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)',
        animationDelay: '0.5s'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0em' }}>1M+</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, marginTop: '0.5rem' }}>Scams Detected</div>
        </div>
        <div style={{ width: '1px', height: '60px', background: 'var(--border-subtle)', display: window.innerWidth > 768 ? 'block' : 'none' }}></div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0em' }}>14.2k</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, marginTop: '0.5rem' }}>Users Protected</div>
        </div>
        <div style={{ width: '1px', height: '60px', background: 'var(--border-subtle)', display: window.innerWidth > 768 ? 'block' : 'none' }}></div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0em' }}>5.1k</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700, marginTop: '0.5rem' }}>Reports Submitted</div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="panel animate-fade-in" style={{
        marginTop: '5rem',
        width: '100%',
        padding: '4rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: 'linear-gradient(to top right, rgba(255, 107, 0, 0.05), rgba(255, 157, 0, 0.05))',
        border: '1px solid rgba(255, 107, 0, 0.1)',
        animationDelay: '0.6s'
      }}>
        <Activity size={48} color="var(--accent-cyan)" style={{ filter: 'drop-shadow(0 0 15px rgba(6, 182, 212, 0.5))', marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem', color: 'var(--text-main)' }}>Join the Cybersecurity Frontline</h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '2.5rem', lineHeight: 1.6 }}>
          Protect your organization from sophisticated phishing campaigns and AI-generated social engineering attacks. Explore the architecture behind ScamShield or view global intelligence trends.
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
            View Threat Intelligence <ArrowRight size={18} />
          </button>
          <button onClick={() => navigate('/how-it-works')} className="btn btn-secondary" style={{ padding: '1rem 2rem' }}>
            Explore Architecture
          </button>
        </div>
      </div>

    </div>
  );
}
