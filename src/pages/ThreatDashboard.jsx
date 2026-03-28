import { useState, useEffect } from 'react';
import { Activity, ShieldBan, Link2Off, TrendingUp, Users, ShieldAlert, Hash, Radar, Globe, Radio, ChevronRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dbService } from '../lib/db';

export default function ThreatDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Feature 1: Live Threat Feed State
  const [liveFeed, setLiveFeed] = useState([
    { id: 1, time: '14:21', platform: 'SMS', type: 'Bank Impersonation', desc: 'Urgent OTP request claiming account blocked.' },
    { id: 2, time: '14:18', platform: 'Email', type: 'Phishing', desc: 'Fake Amazon invoice with malicious PDF link.' },
    { id: 3, time: '14:12', platform: 'Website', type: 'Domain Spoofing', desc: 'Suspicious login page mimicking PayPal.' },
    { id: 4, time: '14:07', platform: 'Social Media', type: 'Giveaway Scam', desc: 'Fake crypto airdrop impersonating Elon Musk.' },
    { id: 5, time: '14:01', platform: 'SMS', type: 'Delivery Scam', desc: 'Fake FedEx package tracking malware link.' },
  ]);

  useEffect(() => {
    // Simulate incoming live threats
    const interval = setInterval(() => {
      const threats = [
        { p: 'SMS', t: 'Bank Impersonation', d: 'Urgent account verification link.' },
        { p: 'Email', t: 'Phishing', d: 'Fake Netflix payment failed alert.' },
        { p: 'Website', t: 'Fake Login', d: 'Clone of Microsoft 365 portal.' },
        { p: 'Social Media', t: 'Impersonation', d: 'Fake customer support handle.' },
        { p: 'SMS', t: 'Delivery Scam', d: 'Unpaid postal customs fee text.' },
      ];
      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      const randomThreat = threats[Math.floor(Math.random() * threats.length)];
      
      const newThreat = {
        id: Date.now(),
        time: timeStr,
        platform: randomThreat.p,
        type: randomThreat.t,
        desc: randomThreat.d
      };
      
      setLiveFeed(prev => [newThreat, ...prev].slice(0, 15)); // Keep last 15
    }, 8500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await dbService.getDashboardAnalytics();
        setDashboardData(data);
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading || !dashboardData) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60vh', color: 'var(--accent-cyan)' }}>
        <Activity className="animate-spin" size={48} />
      </div>
    );
  }

  const { totalDetected, commonType, commonPlatform, trendingKeywords, recentScams, timeline } = dashboardData;

  const stats = [
    { label: 'Scams Detected', value: totalDetected.toLocaleString(), icon: <ShieldBan color="var(--accent-cyan)" size={24} />, trend: 'Aggregating', color: 'var(--accent-cyan)' },
    { label: 'Active Threats', value: '342', icon: <Link2Off color="var(--status-danger)" size={24} />, trend: 'Elevated Risk', color: 'var(--status-danger)' },
    { label: 'Users Protected', value: '14,203', icon: <Users color="var(--status-safe)" size={24} />, trend: '+Active', color: 'var(--status-safe)' },
    { label: 'Reports Submitted', value: '5,102', icon: <Activity color="var(--status-warning)" size={24} />, trend: 'Live Monitoring', color: 'var(--status-warning)' }
  ];

  const formatTimeAgo = (isoString) => {
    const minAgo = Math.floor((new Date() - new Date(isoString)) / 60000);
    if (minAgo < 1) return 'Just now';
    if (minAgo < 60) return `${minAgo}m ago`;
    return `${Math.floor(minAgo/60)}h ago`;
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2.5rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 800, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Activity color="var(--accent-cyan)" size={32} />
            Global Threat Intel
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Live telemetry network mapping global fraud and phishing vectors.</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--status-safe)', fontWeight: 600, fontSize: '0.9rem', background: 'var(--status-safe-bg)', padding: '0.5rem 1rem', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--status-safe)', boxShadow: '0 0 10px var(--status-safe)' }}></div>
          Sensors Online
        </div>
      </header>

      {/* KPI Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {stats.map((stat, i) => (
          <div key={i} className="panel hover-elevate" style={{ padding: '1.5rem', borderTop: `2px solid ${stat.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ background: 'var(--bg-deep)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-subtle)', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)' }}>
                {stat.icon}
              </div>
              <span style={{ fontSize: '0.8rem', color: stat.color, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem', padding: '0.25rem 0.5rem', background: `rgba(${stat.color === 'var(--status-danger)' ? '239, 68, 68' : (stat.color === 'var(--accent-cyan)' ? '255, 107, 0' : (stat.color === 'var(--status-safe)' ? '16, 185, 129' : '245, 158, 11'))}, 0.1)`, borderRadius: '12px' }}>
                <TrendingUp size={14} /> {stat.trend}
              </span>
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.25rem', fontFamily: 'monospace', color: 'var(--text-main)', textShadow: `0 0 10px ${stat.color}15` }}>
              {stat.value}
            </div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        
        {/* Top Split: Live Threat Feed & Timeline Chart */}
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(350px, 1fr) 2fr', gap: '1.5rem', alignItems: 'stretch' }}>
          
          {/* Feature 1: Live Threat Feed */}
          <div className="panel" style={{ padding: '0', display: 'flex', flexDirection: 'column', height: '380px', overflow: 'hidden' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'var(--bg-deep)' }}>
              <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                <Radar size={18} color="var(--accent-cyan)" />
                Live Threat Feed
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="animate-pulse" style={{ color: 'var(--accent-cyan)' }}><Radio size={16} /></span>
              </div>
            </div>
            
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'var(--bg-base)' }}>
              {liveFeed.map((threat) => (
                <div key={threat.id} className="animate-fade-in panel hover-elevate" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', padding: '0.75rem', fontSize: '0.85rem', border: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span style={{ color: 'var(--accent-cyan)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', background: 'rgba(255, 107, 0, 0.1)', padding: '0.1rem 0.4rem', borderRadius: '4px' }}>
                        {threat.platform}
                      </span>
                      <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>{threat.type}</span>
                    </div>
                    <span style={{ color: 'var(--text-muted)', fontFamily: 'monospace' }}>{threat.time}</span>
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.2rem' }}>
                    {threat.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline Chart */}
          <div className="panel" style={{ padding: '2rem', height: '380px' }}>
            <h2 className="card-title">Threat Volume Timeline (7 Days)</h2>
            <div style={{ width: '100%', height: '85%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timeline} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                  <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--accent-cyan)' }}
                  />
                  <Area type="monotone" dataKey="threats" stroke="var(--accent-cyan)" strokeWidth={3} fillOpacity={1} fill="url(#colorThreats)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Feature 3: Community Scam Activity */}
        <div className="panel" style={{ padding: '2rem', borderTop: '2px solid var(--accent-cyan)', background: 'linear-gradient(to bottom, rgba(255, 107, 0, 0.05), transparent)' }}>
          <header style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
            <Globe color="var(--accent-cyan)" size={24} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Community Scam Activity</h2>
          </header>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {/* Most Reported Scam Types */}
            <div>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>Most Reported Scam Types</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}><ChevronRight size={16} color="var(--status-danger)" /> Bank impersonation</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}><ChevronRight size={16} color="var(--status-warning)" /> Fake delivery notifications</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}><ChevronRight size={16} color="var(--accent-cyan)" /> Crypto investment scams</li>
              </ul>
            </div>
            
            {/* Most Targeted Platforms */}
            <div>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>Most Targeted Platforms</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                   <div style={{ width: '8px', height: '8px', background: 'var(--accent-cyan)', borderRadius: '50%' }}></div> SMS (42%)
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                   <div style={{ width: '8px', height: '8px', background: 'var(--accent-blue)', borderRadius: '50%' }}></div> Email (35%)
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                   <div style={{ width: '8px', height: '8px', background: 'var(--status-warning)', borderRadius: '50%' }}></div> Social Media (15%)
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                   <div style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%' }}></div> Websites (8%)
                </li>
              </ul>
            </div>
            
            {/* Trending Scam Keywords */}
            <div>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>Trending Scam Keywords</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['verify account', 'urgent action', 'claim reward', 'payment failed'].map((kw, i) => (
                  <span key={i} style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', padding: '0.4rem 0.8rem', borderRadius: '4px', fontSize: '0.85rem', fontFamily: 'monospace', color: 'var(--text-main)' }}>
                    {kw}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Most Impersonated Brands */}
            <div>
              <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '0.5rem' }}>Most Impersonated Brands</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {['Amazon', 'SBI Bank', 'PayPal', 'FedEx', 'Microsoft'].map((brand, i) => (
                  <span key={i} style={{ background: 'rgba(255, 107, 0, 0.05)', border: '1px solid rgba(255, 107, 0, 0.2)', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-cyan)' }}>
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Existing Interceptions Table */}
        <div className="panel" style={{ padding: '2rem' }}>
          <h2 className="card-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>Recent System Interceptions</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Historical Data Dump</span>
          </h2>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th style={{ padding: '1rem', fontWeight: 600 }}>Event ID</th>
                  <th style={{ padding: '1rem', fontWeight: 600 }}>Signature / Vector</th>
                  <th style={{ padding: '1rem', fontWeight: 600 }}>Origin Node</th>
                  <th style={{ padding: '1rem', fontWeight: 600 }}>Severity Index</th>
                  <th style={{ padding: '1rem', fontWeight: 600 }}>Timestamp (UTC)</th>
                </tr>
              </thead>
              <tbody>
                {recentScams.map((report, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border-subtle)', transition: 'background 0.2s' }}>
                    <td style={{ padding: '1rem', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{report.id}</td>
                    <td style={{ padding: '1rem', fontWeight: 600, color: 'var(--text-main)' }}>{report.type}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ background: 'var(--bg-deep)', border: '1px solid var(--border-subtle)', padding: '0.35rem 0.6rem', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                        {report.platform}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`badge badge-${report.risk?.toLowerCase() || 'warning'}`}>
                        {report.risk === 'Dangerous' ? <ShieldAlert size={14} /> : null} {report.risk}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem', fontFamily: 'monospace' }}>
                      {formatTimeAgo(report.timestamp)}
                    </td>
                  </tr>
                ))}
                {recentScams.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      No threats recorded yet. Perform a scan to generate intel.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
