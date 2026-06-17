import { ShieldCheck, Clock, RefreshCw, IndianRupee, Leaf, Heart } from 'lucide-react';

const features = [
  {
    icon: <ShieldCheck size={32} />, emoji: '🛡️',
    title: 'Verified Home Kitchens',
    desc: 'Every cook is personally verified by our team. We inspect the kitchen, hygiene standards, and food quality before onboarding.',
    color: '#16A34A',
    bg: '#DCFCE7',
  },
  {
    icon: <Clock size={32} />, emoji: '🌅',
    title: 'Daily Fresh Cooking',
    desc: 'No reheated food. Every meal is freshly cooked the same morning. You\'ll taste the difference from the first bite.',
    color: '#F97316',
    bg: '#FFF7ED',
  },
  {
    icon: <RefreshCw size={32} />, emoji: '🔄',
    title: 'Backup Guarantee',
    desc: 'If your assigned cook is unavailable, we activate a backup cook from nearby. Your meals are never interrupted — guaranteed.',
    color: '#7C3AED',
    bg: '#F5F3FF',
    highlight: true,
  },
  {
    icon: <IndianRupee size={32} />, emoji: '💰',
    title: 'Truly Affordable',
    desc: 'At just ₹83/day, enjoy healthy home-cooked meals that cost less than eating out while being far more nutritious.',
    color: '#FBBF24',
    bg: '#FFFBEB',
  },
  {
    icon: <Leaf size={32} />, emoji: '🥦',
    title: '100% Fresh Ingredients',
    desc: 'Cooks buy vegetables fresh every morning from local markets. No frozen or packaged ingredients — ever.',
    color: '#16A34A',
    bg: '#DCFCE7',
  },
  {
    icon: <Heart size={32} />, emoji: '❤️',
    title: 'Cooked with Love',
    desc: 'These aren\'t restaurant cooks — they\'re homemakers who genuinely care. Every meal is made with the warmth of home.',
    color: '#E11D48',
    bg: '#FFF1F2',
  },
];

export default function TrustFeatures() {
  return (
    <section id="trust" className="section" style={{
      background: 'linear-gradient(180deg, #FFF7ED 0%, #FFFBF5 100%)',
    }}>
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <div className="tag">🛡️ Why Trust Us</div>
          <h2 className="section-title">Built on Trust, Delivered with Care</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 56px' }}>
            We know you're trusting us with your daily meals. Here's how we ensure you never have to worry.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px',
        }}>
          {features.map((f, i) => (
            <div key={i} style={{
              background: '#fff',
              border: f.highlight ? `2px solid ${f.color}` : '1px solid #FDE8C8',
              borderRadius: '24px', padding: '32px 28px',
              boxShadow: f.highlight ? `0 8px 32px ${f.color}22` : '0 2px 12px rgba(0,0,0,0.04)',
              transition: 'transform 0.3s, box-shadow 0.3s',
              position: 'relative', overflow: 'hidden',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = `0 12px 40px ${f.color}25`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = f.highlight ? `0 8px 32px ${f.color}22` : '0 2px 12px rgba(0,0,0,0.04)';
              }}
            >
              {f.highlight && (
                <div style={{
                  position: 'absolute', top: '14px', right: '14px',
                  background: f.color, color: '#fff', fontSize: '0.65rem',
                  fontWeight: 700, padding: '3px 10px', borderRadius: '100px',
                }}>IMPORTANT</div>
              )}
              <div style={{
                width: '60px', height: '60px', borderRadius: '16px',
                background: f.bg, display: 'flex', alignItems: 'center',
                justifyContent: 'center', marginBottom: '20px', fontSize: '1.8rem',
              }}>{f.emoji}</div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1C1917', marginBottom: '10px' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#78716C', lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #trust .container > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #trust .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
