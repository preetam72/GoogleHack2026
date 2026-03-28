import { useState } from 'react';
import { Send, CheckCircle2, MessageSquare, Mail, Globe, MessageCircle, FileWarning } from 'lucide-react';
import { dbService } from '../lib/db';

export default function ReportScam() {
  const [formData, setFormData] = useState({ platform: 'SMS', message: '', link: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await dbService.saveUserReport(formData);
      setSuccess(true);
      setFormData({ platform: 'SMS', message: '', link: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err) {
      console.error("Failed to submit report:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const platforms = [
    { id: 'SMS', label: 'SMS Text', icon: <MessageSquare size={20} /> },
    { id: 'Email', label: 'Email', icon: <Mail size={20} /> },
    { id: 'WhatsApp', label: 'WhatsApp', icon: <MessageCircle size={20} /> },
    { id: 'Website', label: 'Website', icon: <Globe size={20} /> }
  ];

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--text-main)' }}>
          <FileWarning color="var(--accent-cyan)" size={32} />
          Submit Threat Intel
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Contribute to the global scam blacklist. Your reports help train our point-in-time heuristic models.
        </p>
      </header>

      <div className="panel animate-fade-in" style={{ padding: '2.5rem' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Platform Selector */}
          <div>
            <label>Origin Vector (Platform)</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginTop: '0.5rem' }}>
              {platforms.map(p => (
                <div 
                  key={p.id}
                  onClick={() => setFormData({...formData, platform: p.id})}
                  style={{
                    padding: '1rem',
                    border: `2px solid ${formData.platform === p.id ? 'var(--accent-cyan)' : 'var(--border-subtle)'}`,
                    borderRadius: '8px',
                    background: formData.platform === p.id ? 'rgba(255, 107, 0, 0.05)' : 'var(--bg-deep)',
                    color: formData.platform === p.id ? 'var(--accent-cyan)' : 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.75rem',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {p.icon}
                  <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{p.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label>Suspicious URI / Link (Optional)</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="e.g. http://login-verify-secure.com"
              value={formData.link}
              onChange={(e) => setFormData({...formData, link: e.target.value})}
              style={{ padding: '1.25rem' }}
            />
          </div>

          <div>
            <label>Raw Payload Content</label>
            <textarea 
              className="input-field" 
              rows={6}
              required
              placeholder="Paste the exact message or email headers here to ensure accurate heuristic matching..."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              style={{ fontFamily: 'monospace', fontSize: '0.95rem', padding: '1.25rem' }}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={isSubmitting || !formData.message}
            style={{ padding: '1.25rem', marginTop: '1rem', fontSize: '1.1rem' }}
          >
            {isSubmitting ? 'Transmitting to Intelligence Network...' : (
              <>
                <Send size={20} /> Submit Threat Data
              </>
            )}
          </button>
        </form>
      </div>

      {success && (
        <div className="panel animate-fade-in" style={{ 
          marginTop: '2rem', 
          padding: '1.5rem', 
          background: 'var(--status-safe-bg)', 
          border: '1px solid rgba(16, 185, 129, 0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          color: 'var(--status-safe)'
        }}>
          <CheckCircle2 size={24} />
          <div>
            <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--status-safe)' }}>Intelligence Ingested Successfully</strong>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>The threat signature has been added to our global database.</span>
          </div>
        </div>
      )}
    </div>
  );
}
