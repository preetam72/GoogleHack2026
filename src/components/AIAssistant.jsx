import { useState } from 'react';
import { askAIAssistant } from '../lib/gemini';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Security AI Assistant initialized. Ask me about threat vectors, phishing identification, or platform capabilities." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    try {
      const resp = await askAIAssistant(userMsg);
      setMessages(prev => [...prev, { role: 'assistant', text: resp }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Network Error: Unable to reach Gemini inference engine." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button 
        className="btn btn-primary"
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          borderRadius: '50%',
          width: '64px',
          height: '64px',
          padding: 0,
          boxShadow: '0 0 30px rgba(6, 182, 212, 0.5)',
          zIndex: 999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
        }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle AI Security Assistant"
      >
        {isOpen ? <X size={28} /> : <Bot size={28} />}
      </button>

      {isOpen && (
        <div className="panel animate-fade-in" style={{
          position: 'fixed',
          bottom: '7rem',
          right: '2rem',
          width: '380px',
          height: '550px',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 999,
          overflow: 'hidden',
          padding: 0,
          boxShadow: '0 20px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)'
        }}>
          {/* Chat Header */}
          <div style={{
            padding: '1.25rem',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'var(--bg-panel-solid)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <div className="animate-pulse" style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--accent-cyan)', boxShadow: '0 0 10px var(--accent-cyan)' }}></div>
            <strong style={{ fontSize: '1.1rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Security AI Query Mode</strong>
          </div>
          
          {/* Chat Messages Log */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '1.25rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            background: 'var(--bg-deep)'
          }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%',
                display: 'flex',
                gap: '0.75rem',
                flexDirection: m.role === 'user' ? 'row-reverse' : 'row'
              }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '50%', 
                  background: m.role === 'user' ? 'var(--accent-blue)' : 'var(--bg-panel-solid)',
                  border: m.role === 'user' ? 'none' : '1px solid var(--accent-cyan)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                }}>
                  {m.role === 'user' ? <User size={16} color="#fff" /> : <Bot size={18} color="var(--accent-cyan)" />}
                </div>
                
                <div style={{
                  background: m.role === 'user' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${m.role === 'user' ? 'rgba(59, 130, 246, 0.3)' : 'var(--border-subtle)'}`,
                  color: 'var(--text-main)',
                  padding: '1rem',
                  borderRadius: m.role === 'user' ? '12px 0 12px 12px' : '0 12px 12px 12px',
                  fontSize: '0.9rem',
                  lineHeight: 1.5,
                  boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                }}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div style={{ alignSelf: 'flex-start', padding: '0.5rem 3rem', color: 'var(--accent-cyan)', fontSize: '0.85rem' }} className="animate-pulse">
                Querying language model...
              </div>
            )}
          </div>

          {/* Chat Input */}
          <form onSubmit={handleSend} style={{
            padding: '1rem',
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--bg-panel-solid)',
            display: 'flex',
            gap: '0.75rem'
          }}>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Query the AI..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{ padding: '0.75rem 1rem', borderRadius: '8px', fontSize: '0.95rem' }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem', borderRadius: '8px' }} disabled={isLoading}>
              <Send size={20} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
