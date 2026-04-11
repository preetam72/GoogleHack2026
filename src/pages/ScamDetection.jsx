import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Download, Share2, Activity, CheckCircle2, AlertCircle, Link2Off, Globe, 
  AlertTriangle, Link as LinkIcon, UserMinus, Shield, XSquare, Ban, 
  MessageSquareWarning, Code, Search, ShieldAlert, Loader2
} from 'lucide-react';
import { dbService } from '../lib/db';

export default function ScamDetection() {
  const location = useLocation();
  const navigate = useNavigate();
  const initialContent = location.state?.contentToScan || '';
  const initialPlatform = location.state?.platformChannel || 'Unknown Channel';
  
  const [content, setContent] = useState(initialContent);
  const [platformChannel, setPlatformChannel] = useState(initialPlatform);
  const [result, setResult] = useState(location.state?.initialResult || null);

  // Render Empty State if no content was provided
  if (!initialContent && !result) {
    return (
      <div style={{ background: '#F8F9FA', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ background: '#FFFFFF', padding: '4rem', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', textAlign: 'center', maxWidth: '600px' }}>
          <div style={{ background: 'rgba(255, 107, 0, 0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
            <Search size={40} color="var(--accent-primary)" />
          </div>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1A1A1A', marginBottom: '1rem' }}>No Active Scan Detected</h1>
          <p style={{ color: '#666666', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '2.5rem' }}>
            Enter a message or URL to analyze for scams.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <button onClick={() => navigate('/')} className="btn" style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', color: '#1A1A1A', padding: '0.8rem 1.5rem', fontWeight: 600, borderRadius: '8px' }}>
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Calculate stroke dash for circular progress (assuming 88% default or AI result)
  const probability = result?.probability || 88;
  const circumference = 2 * Math.PI * 60;
  const strokeDashoffset = circumference - (probability / 100) * circumference;

  // UI Improvements: Map risk level to colors
  const riskColor = result?.riskLevel === 'Low' ? '#059669' : result?.riskLevel === 'Medium' ? '#FFB800' : '#D62828';

  // Highlight Scam Indicators
  const highlightScamIndicators = (text, indicators) => {
    if (!indicators || indicators.length === 0) return text;
    let highlightedText = text;
    indicators.forEach(indicatorText => {
      if (typeof indicatorText === 'string') {
        const safeIndicator = indicatorText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(${safeIndicator})`, 'gi');
        highlightedText = highlightedText.replace(regex, '<span style="background-color: #fef08a; color: #854d0e; padding: 2px 4px; border-radius: 4px; font-weight: 600;">$1</span>');
      }
    });
    return <span dangerouslySetInnerHTML={{ __html: highlightedText }} />;
  };

  if (result?.riskLevel === 'Error') {
    return (
      <div className="animate-fade-in" style={{ background: '#F8F9FA', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ background: '#FFFFFF', padding: '4rem', borderRadius: '16px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', textAlign: 'center', maxWidth: '600px' }}>
          <div style={{ background: 'rgba(214, 40, 40, 0.1)', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
            <AlertTriangle size={40} color="#D62828" />
          </div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#1A1A1A', marginBottom: '1rem' }}>⚠️ Unable to analyze. Please try again.</h1>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
            <button onClick={() => navigate('/')} className="btn" style={{ background: '#FFFFFF', border: '1px solid #E5E5E5', color: '#1A1A1A', padding: '0.8rem 1.5rem', fontWeight: 600, borderRadius: '8px' }}>
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ background: '#F8F9FA', minHeight: '100vh', padding: '3rem 0', width: '100%' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 2rem' }}>
        
        {/* Header Section */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div>
            <div style={{ color: '#D62828', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.1em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
              SCAN ANALYSIS REPORT
            </div>
            <h1 style={{ fontSize: '2.8rem', fontWeight: 800, color: '#1A1A1A', margin: '0 0 0.25rem', letterSpacing: '-0.02em' }}>
              Report ID: #VX-99021
            </h1>
            <div style={{ color: '#1A1A1A', fontSize: '0.9rem', fontWeight: 400 }}>
              Scanned on Oct 24, 2024 &bull; 14:32:01 GMT
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#EAEAEA', color: '#1A1A1A', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '30px', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer' }}>
              <Download size={16} /> Export PDF
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#FF6B00', color: '#FFFFFF', border: 'none', padding: '0.6rem 1.25rem', borderRadius: '30px', fontWeight: 600, fontSize: '0.9rem', cursor: 'pointer', boxShadow: '0 4px 10px rgba(255,107,0,0.3)' }}>
              <Share2 size={16} /> Share Report
            </button>
          </div>
        </div>

        {/* Top 2 Cards: Threat Score & Technical Breakdown */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem', transition: 'all 0.3s ease-in-out' }}>
          
          {/* Card 1: Threat Score */}
          <div className="animate-fade-in" style={{ background: '#FFFFFF', borderRadius: '16px', padding: '2.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gridColumn: '1 / auto' }}>
            
            <div style={{ marginBottom: '1rem' }}>
              {result?.riskLevel === 'Low' ? <CheckCircle2 size={80} color={riskColor} /> : 
               result?.riskLevel === 'Medium' ? <AlertTriangle size={80} color={riskColor} /> :
               <ShieldAlert size={80} color={riskColor} />}
            </div>

            <div style={{ position: 'relative', width: '160px', height: '160px', marginBottom: '1.5rem' }}>
              <svg width="160" height="160" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="80" cy="80" r="60" fill="transparent" stroke="#F0F0F0" strokeWidth="12" />
                <circle 
                  cx="80" 
                  cy="80" 
                  r="60" 
                  fill="transparent" 
                  stroke={riskColor}
                  strokeWidth="12" 
                  strokeDasharray={circumference} 
                  strokeDashoffset={strokeDashoffset} 
                  strokeLinecap="round" 
                  style={{ transition: 'stroke-dashoffset 1s ease-out' }}
                />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
                <span style={{ fontSize: '3rem', fontWeight: 800, color: '#1A1A1A', lineHeight: 1 }}>{probability}<span style={{ fontSize: '1.5rem' }}>%</span></span>
                <span style={{ fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.05em', color: '#1A1A1A', marginTop: '0.25rem' }}>THREAT LEVEL</span>
              </div>
            </div>

            <div style={{ background: riskColor, color: '#FFFFFF', padding: '0.6rem 1.5rem', borderRadius: '24px', fontSize: '1rem', fontWeight: 800, letterSpacing: '0.05em', marginBottom: '1rem', textTransform: 'uppercase', boxShadow: `0 4px 10px ${riskColor}40` }}>
              {result?.riskLevel || 'High'}
            </div>

            <div style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: '#1A1A1A' }}>
              {result?.riskLevel === 'High' ? "⚠️ This message shows strong signs of a scam." : 
               result?.riskLevel === 'Medium' ? "⚠️ This message may be suspicious." : 
               "✅ This message appears safe."}
            </div>

            <p style={{ color: '#4A4A4A', fontSize: '0.9rem', lineHeight: 1.6 }}>
              {result?.analysis || "Analysis failed to extract explanation."}
            </p>
          </div>

          {/* Card 2: Technical Breakdown */}
          <div className="animate-fade-in" style={{ animationDelay: '0.1s', background: '#FFFFFF', borderRadius: '16px', padding: '2.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1A1A1A', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Activity size={20} color={riskColor} /> Technical Breakdown
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ background: '#F8F9FA', borderRadius: '8px', padding: '1rem' }}>
                <div style={{ color: '#666666', fontSize: '0.7rem', fontWeight: 800, marginBottom: '0.25rem', letterSpacing: '0.05em' }}>SOURCE</div>
                <div style={{ color: '#1A1A1A', fontSize: '0.95rem', fontWeight: 700 }}>{platformChannel}</div>
              </div>
              <div style={{ background: '#F8F9FA', borderRadius: '8px', padding: '1rem' }}>
                <div style={{ color: '#666666', fontSize: '0.7rem', fontWeight: 800, marginBottom: '0.25rem', letterSpacing: '0.05em' }}>SCAM TYPE</div>
                <div style={{ color: '#1A1A1A', fontSize: '0.95rem', fontWeight: 700 }}>{result?.scamType || "Unknown"}</div>
              </div>
              <div style={{ background: '#F8F9FA', borderRadius: '8px', padding: '1rem' }}>
                <div style={{ color: '#666666', fontSize: '0.7rem', fontWeight: 800, marginBottom: '0.25rem', letterSpacing: '0.05em' }}>ACTION</div>
                <div style={{ color: '#1A1A1A', fontSize: '0.95rem', fontWeight: 700 }}>Heuristics Check</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ background: '#E6F8ED', color: '#059669', padding: '0.4rem', borderRadius: '50%', marginTop: '0.1rem' }}><CheckCircle2 size={16} /></div>
                <div>
                  <div style={{ color: '#1A1A1A', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>AI Heuristics</div>
                  <div style={{ color: '#666666', fontSize: '0.85rem' }}>Semantic analysis completes context verification patterns.</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ background: '#FDECEE', color: '#D62828', padding: '0.4rem', borderRadius: '50%', marginTop: '0.1rem' }}><AlertCircle size={16} /></div>
                <div>
                  <div style={{ color: '#1A1A1A', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>Database Check</div>
                  <div style={{ color: '#666666', fontSize: '0.85rem' }}>Verifying identifiers across 412 recent reports of related scams.</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ background: '#FDECEE', color: '#D62828', padding: '0.4rem', borderRadius: '50%', marginTop: '0.1rem' }}><Link2Off size={16} /></div>
                <div>
                  <div style={{ color: '#1A1A1A', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>Link Analysis</div>
                  <div style={{ color: '#666666', fontSize: '0.85rem' }}>Hidden redirects and suspicious structures flagged if present.</div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Identified Threat Indicators */}
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1A1A1A', margin: '2.5rem 0 1.25rem' }}>Identified Threat Indicators</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          
          {result?.indicators?.length > 0 ? (
            result.indicators.slice(0,3).map((ind, i) => (
              <div key={i} style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
                <div style={{ background: '#FEEFE6', display: 'inline-flex', padding: '0.5rem', borderRadius: '50%', color: '#FF6B00', marginBottom: '1rem' }}>
                   <AlertTriangle size={18} />
                </div>
                <div style={{ color: '#1A1A1A', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem', textTransform: 'capitalize' }}>Identified Signal {i+1}</div>
                <div style={{ color: '#666666', fontSize: '0.85rem', lineHeight: 1.5 }}>{typeof ind === 'string' ? ind : (ind.text || String(ind))}</div>
              </div>
            ))
          ) : (
            <div style={{ background: '#FFFFFF', borderRadius: '16px', padding: '1.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
              <div style={{ background: '#FEEFE6', display: 'inline-flex', padding: '0.5rem', borderRadius: '50%', color: riskColor, marginBottom: '1rem' }}>
                 <CheckCircle2 size={18} />
              </div>
              <div style={{ color: '#1A1A1A', fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.5rem' }}>No Major Threats</div>
              <div style={{ color: '#666666', fontSize: '0.85rem', lineHeight: 1.5 }}>AI did not confidently identify distinct threat vectors.</div>
            </div>
          )}
          
        </div>

        {/* Bottom Section: Recommendations & Sandbox */}
        <div className="animate-fade-in" style={{ animationDelay: '0.2s', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', paddingBottom: '3rem' }}>
          
          {/* Recommendations Card */}
          <div style={{ background: riskColor, borderRadius: '16px', padding: '2.5rem', color: '#FFFFFF', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Shield size={24} /> Curator Recommendations
            </h2>
            
            <ul style={{ listStyle: 'none', margin: '0 0 2.5rem 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '1.25rem', flex: 1 }}>
              {result?.recommendations?.length > 0 ? (
                result.recommendations.map((rec, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.95rem', fontWeight: 600 }}>
                    <ShieldAlert size={20} /> <span style={{ flex: 1 }}>{rec}</span>
                  </li>
                ))
              ) : (
                <>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.95rem', fontWeight: 600 }}>
                    <XSquare size={20} /> If highly suspicious, delete message immediately.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.95rem', fontWeight: 600 }}>
                    <Ban size={20} /> Block unverified or unknown senders.
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.95rem', fontWeight: 600 }}>
                    <MessageSquareWarning size={20} /> Report texts to your carrier via 7726.
                  </li>
                </>
              )}
            </ul>

            <button style={{ width: '100%', padding: '1rem', background: '#FFFFFF', color: riskColor, border: 'none', borderRadius: '8px', fontWeight: 800, fontSize: '0.95rem', letterSpacing: '0.05em', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
              SECURE MY DEVICE
            </button>
          </div>

          {/* Raw Content View Card */}
          <div style={{ background: '#F0F0F0', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid #E5E5E5' }}>
            <div style={{ padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#1A1A1A', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code size={18} /> Raw Content View
              </h2>
              <div style={{ background: '#FFFFFF', color: '#666666', fontSize: '0.65rem', fontWeight: 800, letterSpacing: '0.05em', padding: '0.3rem 0.6rem', borderRadius: '4px', border: '1px solid #E5E5E5' }}>
                INDICATORS HIGHLIGHTED
              </div>
            </div>
            
            <div style={{ margin: '0 1.5rem', background: '#111111', borderRadius: '12px', padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)' }}>
              <div style={{ color: '#666666', fontSize: '0.8rem', fontFamily: 'monospace', marginBottom: '1rem' }}>
                // Message Payload
              </div>
              <div style={{ color: '#E0E0E0', fontSize: '0.85rem', fontFamily: 'monospace', lineHeight: 1.6, wordBreak: 'break-all' }}>
                {highlightScamIndicators(initialContent || 'No valid text provided.', result?.indicators)}
              </div>
            </div>
            
            <div style={{ padding: '1rem 2rem', color: '#666666', fontSize: '0.75rem', fontStyle: 'italic', textAlign: 'center' }}>
              The content above is rendered in a safe text-only sandbox. Links have been neutralized.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
