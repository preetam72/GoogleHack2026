import { Cpu, ArrowDown, SearchCode, BrainCircuit, ShieldCheck } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      icon: <SearchCode size={40} color="var(--accent-blue)" style={{ filter: 'drop-shadow(0 0 10px rgba(59, 130, 246, 0.4))' }} />,
      title: 'Payload Ingestion & Parsing',
      description: 'The user submits a suspicious text, email, or URL through our platform-agnostic scanner. The system immediately parses the structure, extracts any hidden links, and determines the communication channel context (e.g., SMS vs. Social Media).',
      color: 'var(--accent-blue)'
    },
    {
      id: 2,
      icon: <BrainCircuit size={40} color="var(--accent-cyan)" style={{ filter: 'drop-shadow(0 0 10px rgba(6, 182, 212, 0.4))' }} />,
      title: 'AI-Driven Heuristic Engine',
      description: 'The sanitized payload is securely routed to the Google Gemini AI inference engine. Driven by custom cybersecurity prompts, the AI hunts for social engineering manipulation tactics, urgency cues, brand impersonation, and malicious URL patterns.',
      color: 'var(--accent-cyan)'
    },
    {
      id: 3,
      icon: <ShieldCheck size={40} color="var(--status-safe)" style={{ filter: 'drop-shadow(0 0 10px rgba(16, 185, 129, 0.4))' }} />,
      title: 'Diagnostic Reporting & Remediation',
      description: 'The system renders a real-time Threat Intelligence Diagnostic Report. It classifies the risk level, assigns a confidence probability score, maps out specific threat indicators, and allows the user to trigger a dynamically generated Education Breakdown to understand the attacker\'s strategy.',
      color: 'var(--status-safe)'
    }
  ];

  return (
    <div style={{ maxWidth: '1000px', margin: '2rem auto', display: 'flex', flexDirection: 'column', gap: '4rem' }}>
      <header className="animate-fade-in" style={{ textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 107, 0, 0.1)', padding: '1rem', borderRadius: '50%', marginBottom: '1.5rem', border: '1px solid rgba(255, 107, 0, 0.2)', boxShadow: '0 0 20px rgba(255, 107, 0, 0.1)' }}>
          <Cpu color="var(--accent-cyan)" size={48} />
        </div>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--text-main)' }}>
          Detection Architecture
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
          Visualizing the backend payload analysis sequence and heuristic modeling that powers ScamShield AI.
        </p>
      </header>

      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', animationDelay: '0.2s', position: 'relative' }}>
        {/* Connection Line */}
        <div style={{ position: 'absolute', top: '2rem', bottom: '2rem', left: '2.5rem', width: '2px', background: 'linear-gradient(to bottom, var(--accent-blue), var(--accent-cyan), var(--status-safe))', zIndex: 0, opacity: 0.5 }}></div>

        {steps.map((step, index) => (
          <div key={step.id} className="panel hover-elevate" style={{ position: 'relative', zIndex: 1, display: 'flex', gap: '2rem', padding: '2.5rem', borderLeft: `4px solid ${step.color}` }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--bg-deep)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${step.color}`, boxShadow: `inset 0 2px 10px rgba(0,0,0,0.02), 0 5px 15px -5px ${step.color}` }}>
                {step.icon}
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: step.color, background: 'rgba(0,0,0,0.05)', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%' }}>
                {step.id}
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1 }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '1rem' }}>{step.title}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.6 }}>{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
