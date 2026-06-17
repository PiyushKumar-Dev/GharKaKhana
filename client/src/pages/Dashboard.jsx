import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Users, ChefHat, ArrowLeft, RefreshCw } from 'lucide-react';

const API = 'http://localhost:5000/api';

export default function Dashboard() {
  const [customers, setCustomers] = useState([]);
  const [cooks, setCooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('customers');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (pin === '1234') { // Simple hardcoded PIN for MVP
      setIsAuthenticated(true);
      fetchData();
    } else {
      setError('Incorrect PIN');
      setPin('');
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [c, k] = await Promise.all([
        axios.get(`${API}/customers`),
        axios.get(`${API}/cooks`),
      ]);
      setCustomers(c.data);
      setCooks(k.data);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const stats = [
    { label: 'Total Customers', value: customers.length, icon: '👤', color: '#F97316', bg: '#FFF7ED' },
    { label: 'Home Cooks', value: cooks.length, icon: '👩‍🍳', color: '#16A34A', bg: '#DCFCE7' },
    {
      label: 'Veg Basic', icon: '🌿', color: '#FBBF24', bg: '#FFFBEB',
      value: customers.filter(c => c.plan === 'Veg Basic').length,
    },
    {
      label: 'Veg Premium', icon: '⭐', color: '#7C3AED', bg: '#F5F3FF',
      value: customers.filter(c => c.plan === 'Veg Premium').length,
    },
  ];

  const tableStyle = { width: '100%', borderCollapse: 'collapse' };
  const thStyle = {
    padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem',
    fontWeight: 700, color: '#78716C', textTransform: 'uppercase',
    letterSpacing: '0.5px', borderBottom: '2px solid #FDE8C8',
    background: '#FFF7ED',
  };
  const tdStyle = {
    padding: '14px 16px', fontSize: '0.875rem', color: '#57534E',
    borderBottom: '1px solid #FDE8C8',
  };

  if (!isAuthenticated) {
    return (
      <div style={{ minHeight: '100vh', background: '#FFFBF5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Poppins, sans-serif' }}>
        <div style={{ background: '#fff', padding: '40px', borderRadius: '24px', boxShadow: '0 8px 32px rgba(249,115,22,0.08)', border: '1px solid #FDE8C8', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔒</div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1C1917', marginBottom: '8px' }}>Admin Access</h2>
          <p style={{ color: '#78716C', fontSize: '0.875rem', marginBottom: '24px' }}>Please enter the PIN to view the dashboard.</p>
          <form onSubmit={handleLogin}>
            <input 
              type="password" 
              value={pin} 
              onChange={e => setPin(e.target.value)} 
              placeholder="Enter PIN" 
              style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '2px solid #FDE8C8', marginBottom: '16px', fontSize: '1rem', textAlign: 'center', boxSizing: 'border-box', fontFamily: 'Poppins, sans-serif' }}
              autoFocus
            />
            {error && <p style={{ color: '#DC2626', fontSize: '0.8rem', marginBottom: '16px', fontWeight: 600 }}>{error}</p>}
            <button type="submit" style={{ width: '100%', padding: '14px', borderRadius: '12px', background: 'linear-gradient(135deg, #F97316, #FBBF24)', color: '#fff', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', fontFamily: 'Poppins, sans-serif' }}>
              Unlock Dashboard
            </button>
          </form>
          <Link to="/" style={{ display: 'block', marginTop: '24px', color: '#A8A29E', fontSize: '0.85rem', textDecoration: 'none' }}>
            ← Back to website
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#FFFBF5', fontFamily: 'Poppins, sans-serif' }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #F97316, #FBBF24)',
        padding: '24px', color: '#fff',
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <Link to="/" style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: 'rgba(255,255,255,0.2)', color: '#fff',
              padding: '8px 16px', borderRadius: '100px', fontSize: '0.85rem', fontWeight: 600,
              backdropFilter: 'blur(10px)', textDecoration: 'none',
            }}>
              <ArrowLeft size={16} /> Back to Site
            </Link>
            <div>
              <h1 style={{ fontSize: '1.4rem', fontWeight: 800 }}>🍱 GharKaKhana Dashboard</h1>
              <p style={{ opacity: 0.8, fontSize: '0.8rem' }}>Admin overview — signup data</p>
            </div>
          </div>
          <button onClick={fetchData} style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            background: 'rgba(255,255,255,0.2)', color: '#fff', border: 'none',
            padding: '8px 16px', borderRadius: '100px', fontSize: '0.85rem',
            fontWeight: 600, cursor: 'pointer', backdropFilter: 'blur(10px)',
            fontFamily: 'Poppins, sans-serif',
          }}>
            <RefreshCw size={15} /> Refresh
          </button>
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>
        {/* Stats */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '36px',
        }}>
          {stats.map((s, i) => (
            <div key={i} style={{
              background: '#fff', borderRadius: '20px', padding: '24px',
              border: '1px solid #FDE8C8', boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
              display: 'flex', alignItems: 'center', gap: '16px',
            }}>
              <div style={{
                width: '52px', height: '52px', borderRadius: '14px',
                background: s.bg, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '1.6rem', flexShrink: 0,
              }}>{s.icon}</div>
              <div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: s.color, lineHeight: 1.1 }}>
                  {loading ? '—' : s.value}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#78716C', fontWeight: 500 }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', gap: '8px', marginBottom: '24px',
        }}>
          {[
            { key: 'customers', label: '👤 Customers', count: customers.length },
            { key: 'cooks', label: '👩‍🍳 Cooks', count: cooks.length },
          ].map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key)} style={{
              padding: '10px 24px', borderRadius: '100px', border: 'none',
              fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer',
              fontFamily: 'Poppins, sans-serif',
              background: activeTab === t.key ? 'linear-gradient(135deg, #F97316, #FBBF24)' : '#fff',
              color: activeTab === t.key ? '#fff' : '#78716C',
              border: activeTab === t.key ? 'none' : '1px solid #FDE8C8',
              boxShadow: activeTab === t.key ? '0 4px 12px rgba(249,115,22,0.25)' : 'none',
            }}>
              {t.label} {!loading && <span style={{
                marginLeft: '4px', background: activeTab === t.key ? 'rgba(255,255,255,0.3)' : '#FFF7ED',
                color: activeTab === t.key ? '#fff' : '#F97316',
                padding: '1px 7px', borderRadius: '100px', fontSize: '0.7rem', fontWeight: 700,
              }}>{t.count}</span>}
            </button>
          ))}
        </div>

        {/* Table */}
        <div style={{
          background: '#fff', borderRadius: '20px', overflow: 'hidden',
          border: '1px solid #FDE8C8', boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
        }}>
          {loading ? (
            <div style={{ padding: '60px', textAlign: 'center', color: '#A8A29E' }}>
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>⏳</div>
              Loading data from MongoDB...
            </div>
          ) : activeTab === 'customers' ? (
            customers.length === 0 ? (
              <div style={{ padding: '60px', textAlign: 'center', color: '#A8A29E' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>📭</div>
                No customer signups yet. Go share the website!
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      {['#', 'Name', 'Location', 'Preference', 'Plan', 'Phone', 'Registered'].map(h => (
                        <th key={h} style={thStyle}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {customers.map((c, i) => (
                      <tr key={c._id} style={{ transition: 'background 0.15s' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#FFF7ED'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ ...tdStyle, color: '#A8A29E', width: '40px' }}>{i + 1}</td>
                        <td style={{ ...tdStyle, fontWeight: 600, color: '#1C1917' }}>{c.name}</td>
                        <td style={tdStyle}>📍 {c.location}</td>
                        <td style={tdStyle}>
                          <span style={{
                            background: c.foodPreference === 'veg' ? '#DCFCE7' : '#FEE2E2',
                            color: c.foodPreference === 'veg' ? '#16A34A' : '#DC2626',
                            fontSize: '0.72rem', fontWeight: 600, padding: '2px 8px', borderRadius: '100px',
                          }}>
                            {c.foodPreference === 'veg' ? '🌿 Veg' : c.foodPreference === 'non-veg' ? '🍗 Non-Veg' : '🥗 Both'}
                          </span>
                        </td>
                        <td style={tdStyle}>
                          <span style={{
                            background: '#FFF7ED', color: '#F97316',
                            fontSize: '0.72rem', fontWeight: 600, padding: '2px 8px', borderRadius: '100px',
                          }}>{c.plan || 'Veg Basic'}</span>
                        </td>
                        <td style={tdStyle}>{c.phone}</td>
                        <td style={{ ...tdStyle, color: '#A8A29E', fontSize: '0.75rem' }}>
                          {new Date(c.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : (
            cooks.length === 0 ? (
              <div style={{ padding: '60px', textAlign: 'center', color: '#A8A29E' }}>
                <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>👩‍🍳</div>
                No cook registrations yet.
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={tableStyle}>
                  <thead>
                    <tr>
                      {['#', 'Name', 'Cuisine', 'Experience', 'Availability', 'Phone', 'Registered'].map(h => (
                        <th key={h} style={thStyle}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cooks.map((c, i) => (
                      <tr key={c._id} style={{ transition: 'background 0.15s' }}
                        onMouseEnter={e => e.currentTarget.style.background = '#FFF7ED'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <td style={{ ...tdStyle, color: '#A8A29E', width: '40px' }}>{i + 1}</td>
                        <td style={{ ...tdStyle, fontWeight: 600, color: '#1C1917' }}>{c.name}</td>
                        <td style={tdStyle}>🍛 {c.cookingType}</td>
                        <td style={tdStyle}>{c.experience}</td>
                        <td style={tdStyle}>
                          <span style={{
                            background: '#DCFCE7', color: '#16A34A',
                            fontSize: '0.72rem', fontWeight: 600, padding: '2px 8px', borderRadius: '100px',
                          }}>{c.availability}</span>
                        </td>
                        <td style={tdStyle}>{c.phone || '—'}</td>
                        <td style={{ ...tdStyle, color: '#A8A29E', fontSize: '0.75rem' }}>
                          {new Date(c.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
