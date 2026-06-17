import { MapPin, Clock, Users, Zap } from 'lucide-react';

const stats = [
  { icon: <MapPin size={20} />, value: '1 km', label: 'Service Radius', color: '#F97316' },
  { icon: <Clock size={20} />, value: '< 30 min', label: 'Delivery Time', color: '#FBBF24' },
  { icon: <Users size={20} />, value: '3–5', label: 'Users per Cook', color: '#16A34A' },
  { icon: <Zap size={20} />, value: '100%', label: 'Fresh Every Day', color: '#7C3AED' },
];

export default function HyperlocalSection() {
  return (
    <section id="hyperlocal" className="section" style={{ background: '#FFF7ED' }}>
      <div className="container">
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center',
        }}>
          {/* Left — Visual Map Mock */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '340px', height: '340px' }}>
              {/* Outer circles (radius) */}
              {[320, 240, 160, 80].map((size, i) => (
                <div key={i} style={{
                  position: 'absolute',
                  top: '50%', left: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: `${size}px`, height: `${size}px`,
                  borderRadius: '50%',
                  border: `${i === 0 ? 2 : 1}px ${i === 0 ? 'dashed' : 'solid'} rgba(249,115,22,${0.1 + i * 0.08})`,
                  background: i === 3 ? 'rgba(249,115,22,0.08)' : 'transparent',
                }} />
              ))}

              {/* Center — Cook */}
              <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '60px', height: '60px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #F97316, #FBBF24)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.8rem',
                boxShadow: '0 8px 24px rgba(249,115,22,0.4)',
                zIndex: 10,
                animation: 'float 3s ease-in-out infinite',
              }}>👩‍🍳</div>

              {/* Customer dots */}
              {[
                { top: '20%', left: '60%', emoji: '👨', label: 'Rahul' },
                { top: '35%', left: '15%', emoji: '👩', label: 'Priya' },
                { top: '68%', left: '55%', emoji: '🧑', label: 'Arjun' },
                { top: '70%', left: '25%', emoji: '👩', label: 'Sneha' },
              ].map((c, i) => (
                <div key={i} style={{
                  position: 'absolute', top: c.top, left: c.left, zIndex: 5,
                }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '50%',
                    background: '#fff', border: '3px solid #FDE8C8',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.3rem', cursor: 'default',
                  }}>
                    {c.emoji}
                  </div>
                  <div style={{
                    position: 'absolute', top: '-20px', left: '50%', transform: 'translateX(-50%)',
                    background: '#1C1917', color: '#fff',
                    fontSize: '0.6rem', fontWeight: 600, padding: '2px 6px', borderRadius: '6px',
                    whiteSpace: 'nowrap',
                  }}>{c.label}</div>
                </div>
              ))}

              {/* 1km label */}
              <div style={{
                position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)',
                background: '#F97316', color: '#fff',
                fontSize: '0.65rem', fontWeight: 700, padding: '4px 10px',
                borderRadius: '100px', whiteSpace: 'nowrap',
                boxShadow: '0 2px 8px rgba(249,115,22,0.3)',
              }}>📍 1 km radius</div>
            </div>
          </div>

          {/* Right — Content */}
          <div>
            <div className="tag">📍 Hyperlocal Model</div>
            <h2 className="section-title">Your Neighbourhood,<br />Your Kitchen</h2>
            <p style={{ color: '#57534E', marginBottom: '32px', lineHeight: 1.7, fontSize: '0.95rem' }}>
              We don't operate like food delivery apps. GharKaKhana works within a
              <strong style={{ color: '#F97316' }}> 1 km radius</strong> — meaning your food
              never travels far, arrives hotter, and tastes fresher.
            </p>

            {/* Stats grid */}
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '36px',
            }}>
              {stats.map((s, i) => (
                <div key={i} style={{
                  background: '#fff', borderRadius: '16px', padding: '20px',
                  border: '1px solid #FDE8C8', display: 'flex', alignItems: 'center', gap: '14px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                }}>
                  <div style={{
                    width: '44px', height: '44px', borderRadius: '12px',
                    background: `${s.color}15`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: s.color, flexShrink: 0,
                  }}>{s.icon}</div>
                  <div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#1C1917' }}>{s.value}</div>
                    <div style={{ fontSize: '0.75rem', color: '#78716C', fontWeight: 500 }}>{s.label}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              background: 'linear-gradient(135deg, #FFF7ED, #FEF3C7)',
              border: '1px solid #FDE8C8', borderRadius: '16px', padding: '20px',
            }}>
              <p style={{ fontSize: '0.875rem', color: '#57534E', lineHeight: 1.7, fontWeight: 500 }}>
                🏘️ <strong>How clusters work:</strong> We group subscribers by area. One cook serves 3–5
                neighbours in the same building/street. This keeps costs low, delivery fast,
                and your cook accountable.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #hyperlocal .container > div { grid-template-columns: 1fr !important; gap: 40px !important; }
          #hyperlocal .container > div > div:first-child { margin: 0 auto; }
        }
      `}</style>
    </section>
  );
}
