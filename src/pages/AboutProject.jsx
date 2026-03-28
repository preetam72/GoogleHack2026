import { Info, ShieldAlert, Code2, Database, TerminalSquare } from 'lucide-react';

export default function AboutProject() {
  return (
    <div style={{ maxWidth: '1000px', margin: '2rem auto', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      <header className="animate-fade-in" style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 107, 0, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1.5rem', border: '1px solid rgba(255, 107, 0, 0.2)', boxShadow: '0 0 20px rgba(255, 107, 0, 0.1)' }}>
          <Info color="var(--accent-cyan)" size={48} />
        </div>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
          About ScamShield AI
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
          A next-generation cybersecurity intelligence platform designed to democratize enterprise-grade threat detection.
        </p>
      </header>

      <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', animationDelay: '0.2s' }}>
        <div className="panel hover-elevate" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <ShieldAlert size={32} color="var(--status-warning)" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>The Mission</h2>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '1.05rem' }}>
            Digital scams and social engineering attacks cost billions of dollars globally every year, increasingly targeting vulnerable populations through SMS, WhatsApp, and sophisticated phishing emails. 
            <br/><br/>
            Our mission with ScamShield AI is to bridge the gap between complex enterprise security tools and everyday consumers, offering a frictionless, AI-driven scanner that identifies manipulation tactics instantly.
          </p>
        </div>

        <div className="panel hover-elevate" style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', borderTop: '2px solid var(--accent-cyan)' }}>
          <Code2 size={32} color="var(--accent-cyan)" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>The Technical Stack</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ background: 'var(--bg-deep)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}><TerminalSquare size={20} color="var(--accent-blue)" /></div>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-main)', marginBottom: '0.25rem' }}>Frontend Architecture</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>React + Vite SPA utilizing advanced CSS glassmorphism and Lucide icons for a premium UI experience.</span>
              </div>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
              <div style={{ background: 'var(--bg-deep)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}><Database size={20} color="var(--status-safe)" /></div>
              <div>
                <strong style={{ display: 'block', color: 'var(--text-main)', marginBottom: '0.25rem' }}>Intelligence Engine</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.5 }}>Powered by the Google Gemini API to perform point-in-time heuristic analysis on raw text context.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
