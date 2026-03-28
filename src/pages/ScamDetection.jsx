import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ShieldAlert, Fingerprint, Loader2, Info, AlertTriangle, CheckCircle, ShieldX, GraduationCap, Network } from 'lucide-react';
import { analyzeContentForScams, generateScamExplanation } from '../lib/gemini';
import { dbService } from '../lib/db';

export default function ScamDetection() {
  const location = useLocation();
  const initialContent = location.state?.contentToScan || '';
  const initialPlatform = location.state?.platformChannel || 'Unknown Channel';
  
  const [content, setContent] = useState(initialContent);
  const [platformChannel, setPlatformChannel] = useState(initialPlatform);
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  
  const [explainerData, setExplainerData] = useState(null);
  const [isExplaining, setIsExplaining] = useState(false);

  const handleScan = async () => {
    if (!content.trim()) return;
    
    setIsScanning(true);
    setError('');
    setResult(null);
    setExplainerData(null); // Reset explainer on new scan

    try {
      const resp = await analyzeContentForScams(content, platformChannel);
      setResult(resp);
      
      // Save result to the mock database for Threat Intelligence aggregation
      await dbService.saveScanResult({
        contentAnalyzed: content,
        ...resp
      });
    } catch (err) {
      setError('Unable to analyze content. The threat intelligence module encountered a parsing or network error.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleExplain = async () => {
    setIsExplaining(true);
    try {
      const data = await generateScamExplanation(content, result.scamType || "Unknown", platformChannel);
      setExplainerData(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsExplaining(false);
    }
  };

  useEffect(() => {
    if (initialContent) {
      handleScan();
    }
  }, [initialContent]);

  const getRiskColor = (level) => {
    switch(level) {
      case 'Safe': return 'var(--status-safe)';
      case 'Suspicious': return 'var(--status-warning)';
      case 'Dangerous': return 'var(--status-danger)';
      default: return 'var(--text-muted)';
    }
  };

  const getRiskIcon = (level) => {
    switch(level) {
      case 'Safe': return <CheckCircle size={20} color="var(--status-safe)" />;
      case 'Suspicious': return <AlertTriangle size={20} color="var(--status-warning)" />;
      case 'Dangerous': return <ShieldX size={20} color="var(--status-danger)" />;
      default: return <Info size={20} />;
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
          Threat Analyzer Engine
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Deep scan heuristics and AI model evaluation module.
        </p>
      </header>

      <div className="panel" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', gap: '1.5rem', flexDirection: 'column' }}>
          
          <div>
            <label htmlFor="channel-select" style={{ color: 'var(--accent-cyan)' }}>Communication Channel</label>
            <select 
              id="channel-select"
              className="input-field"
              value={platformChannel}
              onChange={(e) => setPlatformChannel(e.target.value)}
              style={{ padding: '1rem', cursor: 'pointer', appearance: 'none' }}
            >
              <option value="Unknown Channel">Auto-Detect / Unknown</option>
              <option value="SMS / Text Message">SMS / Text Message</option>
              <option value="Email">Email</option>
              <option value="Website / URL">Website / URL</option>
              <option value="Social Media">Social Media</option>
            </select>
          </div>

          <div>
            <label htmlFor="manual-scan" style={{ color: 'var(--accent-cyan)' }}>Target Payload for Analysis</label>
            <textarea 
              id="manual-scan"
              className="input-field" 
              placeholder="Input raw SMS payload, email headers/body, or URI..."
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              style={{ fontFamily: 'monospace', fontSize: '0.95rem' }}
            />
          </div>

          <button 
            className="btn btn-primary" 
            onClick={handleScan}
            disabled={isScanning || !content.trim()}
            style={{ width: '100%', padding: '1.25rem', marginTop: '0.5rem' }}
          >
            {isScanning ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                <span className="animate-pulse">AI analyzing potential scam patterns...</span>
              </>
            ) : (
              <>
                <Fingerprint size={20} /> Execute Threat Analysis
              </>
            )}
          </button>
        </div>
      </div>

      {error && (
        <div className="panel animate-fade-in" style={{ padding: '1.5rem', background: 'var(--status-danger-bg)', borderColor: 'rgba(239, 68, 68, 0.4)', color: 'var(--status-danger)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <ShieldAlert size={24} />
          <strong>System Error:</strong> {error}
        </div>
      )}

      {result && (
        <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Fingerprint color="var(--accent-cyan)" /> Diagnostic Report
          </h2>
          
          <div className="panel" style={{ 
            overflow: 'hidden', 
            padding: 0, 
            marginBottom: '2.5rem',
            border: `2px solid ${getRiskColor(result.riskLevel)}`,
            boxShadow: `0 10px 30px -5px rgba(0,0,0,0.1), inset 0 0 20px -10px ${getRiskColor(result.riskLevel)}`
          }}>
            <div style={{ padding: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '3rem', alignItems: 'flex-start', borderBottom: '1px solid var(--border-subtle)', background: 'linear-gradient(to bottom right, rgba(0,0,0,0.01), transparent)' }}>
              
              {/* Risk Level & Circle */}
              <div style={{ flex: '1 1 300px', display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
                <div style={{ 
                  width: '140px', 
                  height: '140px', 
                  borderRadius: '50%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  background: `conic-gradient(${getRiskColor(result.riskLevel)} ${result.probability}%, rgba(0,0,0,0.05) 0)`, 
                  border: `2px solid rgba(0,0,0,0.05)`,
                  boxShadow: `0 5px 25px -5px ${getRiskColor(result.riskLevel)}`,
                  position: 'relative',
                  flexShrink: 0
                }}>
                  <div style={{
                    position: 'absolute', inset: '8px', background: 'var(--bg-deep)', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexDirection: 'column',
                    boxShadow: 'inset 0 4px 15px rgba(0,0,0,0.05), 0 2px 5px rgba(0,0,0,0.02)'
                  }}>
                    <span style={{ fontSize: '2.25rem', fontWeight: 800, color: getRiskColor(result.riskLevel) }}>
                      {result.probability}%
                    </span>
                    <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.15em', marginTop: '0.2rem' }}>RISK SCORE</span>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>Threat Assessment</div>
                    <div className={`badge badge-${result.riskLevel.toLowerCase()}`} style={{ fontSize: '1.1rem', padding: '0.5rem 1rem' }}>
                      {getRiskIcon(result.riskLevel)}
                      {result.riskLevel.toUpperCase()}
                    </div>
                  </div>
                  {result.scamType && (
                    <div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.35rem' }}>Scam Vector</div>
                      <div style={{ fontSize: '1rem', color: 'var(--text-main)', fontWeight: 600 }}>
                        {result.scamType} 
                        {result.platformContext && result.platformContext !== "Unknown Channel" && (
                          <span style={{ color: 'var(--text-muted)', fontWeight: 400, marginLeft: '0.5rem', fontSize: '0.85rem' }}>
                            (via {result.platformContext})
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Education Explainer Trigger */}
                  {result.riskLevel !== 'Safe' && !explainerData && (
                    <div style={{ marginTop: '0.5rem' }}>
                      <button 
                        className="btn"
                        onClick={handleExplain}
                        disabled={isExplaining}
                        style={{ 
                          background: 'rgba(255, 107, 0, 0.1)',
                          border: '1px solid rgba(255, 107, 0, 0.2)',
                          color: 'var(--accent-cyan)',
                          padding: '0.6rem 1rem',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}
                      >
                        {isExplaining ? <Loader2 size={16} className="animate-spin" /> : <GraduationCap size={16} />}
                        {isExplaining ? 'Generating Analysis...' : 'Explain How This Scam Works'}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Horizontal Risk Meter */}
              <div style={{ flex: '1 1 300px', alignSelf: 'center' }}>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>Confidence Meter</span>
                  <span style={{ color: getRiskColor(result.riskLevel), fontWeight: 700 }}>{result.probability}/100</span>
                </div>
                <div style={{ height: '8px', background: 'var(--bg-deep)', borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ 
                    height: '100%', 
                    width: `${result.probability}%`, 
                    background: getRiskColor(result.riskLevel),
                    boxShadow: `0 0 10px ${getRiskColor(result.riskLevel)}`,
                    transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)'
                  }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  <span>0 (Safe)</span>
                  <span>50 (Suspicious)</span>
                  <span>100 (Dangerous)</span>
                </div>
              </div>

            </div>

            <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {/* Indicators List */}
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: 'var(--text-main)', fontSize: '1.1rem' }}>
                  <AlertTriangle size={18} color="var(--accent-cyan)" />
                  Detected Indicators
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {result.indicators && result.indicators.length > 0 ? result.indicators.map((indicator, idx) => (
                    <div key={idx} style={{ 
                      background: 'var(--bg-deep)', 
                      padding: '1rem', 
                      borderRadius: '8px',
                      border: '1px solid var(--border-subtle)',
                      borderLeft: `4px solid ${getRiskColor(result.riskLevel)}`,
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.75rem',
                      fontSize: '0.95rem'
                    }}>
                      <div style={{ paddingTop: '2px' }}>
                        {getRiskIcon(result.riskLevel)}
                      </div>
                      <span style={{ lineHeight: 1.5 }}>{indicator}</span>
                    </div>
                  )) : (
                    <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No significant indicators detected.</div>
                  )}
                </div>
              </div>

              {/* AI Explanation */}
              <div>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', color: 'var(--text-main)', fontSize: '1.1rem' }}>
                  <Fingerprint size={18} color="var(--accent-cyan)" />
                  AI Security Analysis
                </h3>
                <div style={{ 
                  background: 'rgba(255, 107, 0, 0.05)', 
                  padding: '1.5rem', 
                  borderRadius: '8px', 
                  border: '1px solid rgba(255, 107, 0, 0.15)',
                  color: 'var(--text-main)',
                  lineHeight: 1.7,
                  fontSize: '0.95rem'
                }}>
                  {result.analysis}
                </div>
              </div>

            </div>
          </div>

          {/* Scam Similarity Detection / Related Patterns */}
          {result.relatedPatterns && result.relatedPatterns.length > 0 && (
            <div className="panel animate-fade-in" style={{ padding: '2rem', marginBottom: '2.5rem', borderTop: '2px solid var(--accent-cyan)' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.25rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Network color="var(--accent-cyan)" size={20} />
                Related Scam Patterns
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>
                Based on threat network analysis, this payload exhibits structural similarities to the following attack vectors:
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {result.relatedPatterns.map((pattern, idx) => (
                  <li key={idx} style={{ 
                    background: 'rgba(255, 107, 0, 0.1)', 
                    border: '1px solid rgba(255, 107, 0, 0.2)', 
                    color: 'var(--accent-cyan)', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '20px', 
                    fontSize: '0.9rem', 
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-cyan)' }}></div>
                    {pattern}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Education Explainer Card */}
          {explainerData && (
            <div className="panel animate-fade-in" style={{ padding: '2rem', borderTop: '2px solid var(--accent-cyan)', background: 'linear-gradient(to bottom, rgba(255, 107, 0, 0.02), transparent)' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <GraduationCap color="var(--accent-cyan)" size={28} />
                Scam Education Breakdown
              </h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
                <div style={{ background: 'var(--bg-deep)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ color: 'var(--accent-blue)', marginBottom: '0.75rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Attacker Strategy</h4>
                  <p style={{ lineHeight: 1.6, fontSize: '0.95rem', color: 'var(--text-main)' }}>{explainerData.strategy}</p>
                </div>
                
                <div style={{ background: 'var(--bg-deep)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ color: 'var(--status-warning)', marginBottom: '0.75rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Manipulation Tactic</h4>
                  <p style={{ lineHeight: 1.6, fontSize: '0.95rem', color: 'var(--text-main)' }}>{explainerData.manipulation}</p>
                </div>
                
                <div style={{ background: 'var(--bg-deep)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  <h4 style={{ color: 'var(--status-safe)', marginBottom: '0.75rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>How to Stay Safe</h4>
                  <p style={{ lineHeight: 1.6, fontSize: '0.95rem', color: 'var(--text-main)' }}>{explainerData.prevention}</p>
                </div>
              </div>
            </div>
          )}

        </div>
      )}
    </div>
  );
}
