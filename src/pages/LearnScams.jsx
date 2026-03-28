import { BookOpen, CreditCard, Building2, Smartphone, Package, Bitcoin, AlertTriangle } from 'lucide-react';

export default function LearnScams() {
  const scamTypes = [
    {
      id: 'phishing',
      icon: <AlertTriangle size={32} color="var(--status-danger)" style={{ filter: 'drop-shadow(0 0 10px rgba(239, 68, 68, 0.4))' }} />,
      title: 'Phishing Attacks',
      description: 'Fraudulent communications designed to trick victims into revealing sensitive information or installing malware.',
      tactics: ['Urgent demands for action', 'Generic greetings (e.g., "Dear Customer")', 'Mismatched or spoofed URLs'],
      color: 'var(--status-danger)'
    },
    {
      id: 'bank-impersonation',
      icon: <Building2 size={32} color="var(--accent-cyan)" style={{ filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.4))' }} />,
      title: 'Bank Impersonation',
      description: 'Attackers pose as legitimate financial institutions to steal login credentials or authorize fraudulent transfers.',
      tactics: ['Fake fraud alerts', 'Requests to "verify recent activity"', 'Spoofed caller IDs matching the bank'],
      color: 'var(--accent-cyan)'
    },
    {
      id: 'otp',
      icon: <Smartphone size={32} color="var(--status-warning)" style={{ filter: 'drop-shadow(0 0 10px rgba(234, 179, 8, 0.4))' }} />,
      title: 'OTP Interception',
      description: 'Scammers trick users into continuously providing One-Time Passwords to bypass Multi-Factor Authentication (MFA).',
      tactics: ['Claiming the OTP is for "cancellation"', 'SIM swapping attacks', 'Fake customer support calls'],
      color: 'var(--status-warning)'
    },
    {
      id: 'delivery',
      icon: <Package size={32} color="var(--text-main)" style={{ filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.4))' }} />,
      title: 'Fake Delivery Scams',
      description: 'Malicious texts claiming a package cannot be delivered until a "redelivery fee" is paid via a provided link.',
      tactics: ['Tiny link URLs (bit.ly, etc.)', 'Requests for a small $1-$3 fee', 'Impersonating USPS, UPS, or FedEx'],
      color: 'var(--text-main)'
    },
    {
      id: 'crypto',
      icon: <Bitcoin size={32} color="var(--status-safe)" style={{ filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.4))' }} />,
      title: 'Crypto Investment Scams',
      description: 'Promises of guaranteed returns on cryptocurrency investments, often utilizing fake trading platforms.',
      tactics: ['"Pig butchering" romance scams', 'Fake celebrity endorsements', 'High-pressure sales tactics'],
      color: 'var(--status-safe)'
    }
  ];

  return (
    <div style={{ maxWidth: '1200px', margin: '2rem auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
      <header className="animate-fade-in" style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '2.5rem', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 107, 0, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1.5rem', border: '1px solid rgba(255, 107, 0, 0.2)', boxShadow: '0 0 20px rgba(255, 107, 0, 0.1)' }}>
          <BookOpen color="var(--accent-cyan)" size={48} />
        </div>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
          Threat Vector Intelligence
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
          Understanding the anatomy of an attack is the first step in defending against it. Deep dive into the architecture of modern digital scams and social engineering techniques.
        </p>
      </header>
      
      <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', animationDelay: '0.2s' }}>
        {scamTypes.map(scam => (
          <div key={scam.id} className="panel hover-elevate" style={{ display: 'flex', flexDirection: 'column', padding: '2.5rem', borderTop: `2px solid ${scam.color}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'var(--bg-deep)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-subtle)', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.05)' }}>
                {scam.icon}
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-main)' }}>{scam.title}</h2>
            </div>
            
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '2rem', fontSize: '1.05rem', flex: 1 }}>
              {scam.description}
            </p>
            
            <div style={{ background: 'var(--bg-base)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
              <h4 style={{ color: scam.color || 'var(--accent-cyan)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', fontWeight: 700 }}>Common Tactics</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {scam.tactics.map((tactic, idx) => (
                  <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.95rem', color: 'var(--text-main)' }}>
                    <div style={{ marginTop: '0.35rem', width: '6px', height: '6px', borderRadius: '50%', background: scam.color, flexShrink: 0 }}></div>
                    <span style={{ lineHeight: 1.4 }}>{tactic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
