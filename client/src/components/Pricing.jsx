import { Check, Zap, Phone } from 'lucide-react';

const plans = [
  {
    name: 'Veg Basic',
    price: '₹2,500',
    period: '/month',
    perDay: '₹83/day',
    emoji: '🌿',
    desc: 'Perfect for students and budget-conscious professionals.',
    features: [
      '1 meal/day (Lunch)',
      '2 Roti + Dal + Sabzi + Rice',
      'Pickup or delivery within 1 km',
      'Fixed weekly menu',
      'WhatsApp menu updates',
      'Backup cook guarantee',
    ],
    cta: 'Get Started',
    popular: false,
    gradient: false,
  },
  {
    name: 'Veg Premium',
    price: '₹3,500',
    period: '/month',
    perDay: '₹117/day',
    emoji: '⭐',
    desc: 'For professionals who want both lunch and dinner sorted.',
    features: [
      '2 meals/day (Lunch + Dinner)',
      'Extra roti on request',
      'Priority cook matching',
      'Home delivery included',
      'Monthly feedback review',
      'Backup cook guarantee',
      'Weekend special meals',
    ],
    cta: 'Get Premium',
    popular: true,
    gradient: true,
  },
  {
    name: 'Custom Plan',
    price: 'Talk to us',
    period: '',
    perDay: 'Flexible pricing',
    emoji: '🤝',
    desc: 'For families, PGs, or offices needing bulk custom orders.',
    features: [
      'Multiple people (5–20)',
      'Custom menu preferences',
      'Dedicated cook assigned',
      'Flexible meal timings',
      'Corporate billing',
      'Priority support',
    ],
    cta: 'Contact Us',
    popular: false,
    gradient: false,
  },
];

export default function Pricing() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="pricing" className="section" style={{ background: '#FFFBF5' }}>
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <div className="tag">💰 Pricing</div>
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 56px' }}>
            No hidden charges. No surprises. Just honest pricing for honest home food.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px',
          alignItems: 'start',
        }}>
          {plans.map((plan, i) => (
            <div key={i} style={{
              background: plan.gradient
                ? 'linear-gradient(160deg, #F97316 0%, #FBBF24 100%)'
                : '#fff',
              borderRadius: '28px',
              border: plan.popular ? 'none' : '1px solid #FDE8C8',
              padding: plan.popular ? '40px 32px' : '32px',
              boxShadow: plan.popular
                ? '0 20px 60px rgba(249,115,22,0.3)'
                : '0 4px 20px rgba(0,0,0,0.05)',
              position: 'relative',
              transform: plan.popular ? 'scale(1.04)' : 'scale(1)',
              transition: 'transform 0.3s, box-shadow 0.3s',
            }}
              onMouseEnter={e => {
                if (!plan.popular) {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(249,115,22,0.12)';
                }
              }}
              onMouseLeave={e => {
                if (!plan.popular) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.05)';
                }
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                  background: '#1C1917', color: '#FBBF24', fontSize: '0.72rem',
                  fontWeight: 800, padding: '6px 20px', borderRadius: '100px',
                  letterSpacing: '0.5px', whiteSpace: 'nowrap',
                }}>⚡ MOST POPULAR</div>
              )}

              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{plan.emoji}</div>
              <h3 style={{
                fontSize: '1.2rem', fontWeight: 800,
                color: plan.popular ? '#fff' : '#1C1917', marginBottom: '6px',
              }}>{plan.name}</h3>
              <p style={{
                fontSize: '0.8rem', marginBottom: '20px',
                color: plan.popular ? 'rgba(255,255,255,0.8)' : '#78716C',
              }}>{plan.desc}</p>

              <div style={{ marginBottom: '8px' }}>
                <span style={{
                  fontSize: plan.price.includes('₹') ? '2.5rem' : '1.4rem',
                  fontWeight: 900,
                  color: plan.popular ? '#fff' : '#1C1917',
                }}>{plan.price}</span>
                <span style={{
                  fontSize: '0.875rem', fontWeight: 500,
                  color: plan.popular ? 'rgba(255,255,255,0.7)' : '#78716C',
                }}>{plan.period}</span>
              </div>
              <div style={{
                display: 'inline-block',
                background: plan.popular ? 'rgba(255,255,255,0.2)' : '#FFF7ED',
                color: plan.popular ? '#fff' : '#F97316',
                fontSize: '0.75rem', fontWeight: 600,
                padding: '4px 12px', borderRadius: '100px', marginBottom: '28px',
              }}>{plan.perDay}</div>

              <ul style={{ marginBottom: '28px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {plan.features.map((f, j) => (
                  <li key={j} style={{
                    display: 'flex', alignItems: 'flex-start', gap: '10px',
                    fontSize: '0.85rem',
                    color: plan.popular ? 'rgba(255,255,255,0.9)' : '#57534E',
                  }}>
                    <Check size={16} style={{
                      flexShrink: 0, marginTop: '2px',
                      color: plan.popular ? '#fff' : '#16A34A',
                    }} />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => plan.name === 'Custom Plan'
                  ? window.open('https://wa.me/919760734009', '_blank')
                  : scrollTo('signup')
                }
                style={{
                  width: '100%', padding: '14px', borderRadius: '14px',
                  fontWeight: 700, fontSize: '0.95rem',
                  background: plan.popular ? '#fff' : 'linear-gradient(135deg, #F97316, #FBBF24)',
                  color: plan.popular ? '#F97316' : '#fff',
                  border: 'none', cursor: 'pointer',
                  boxShadow: plan.popular ? '0 4px 16px rgba(0,0,0,0.1)' : '0 4px 16px rgba(249,115,22,0.3)',
                  transition: 'opacity 0.2s, transform 0.2s',
                }}
                onMouseEnter={e => { e.target.style.opacity = '0.9'; e.target.style.transform = 'scale(1.02)'; }}
                onMouseLeave={e => { e.target.style.opacity = '1'; e.target.style.transform = 'scale(1)'; }}
              >
                {plan.name === 'Custom Plan' ? <><Phone size={15} style={{ display: 'inline', marginRight: 6 }} />{plan.cta}</> : plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', marginTop: '32px', fontSize: '0.8rem', color: '#A8A29E' }}>
          💳 Pay monthly • Cancel anytime • No long-term commitment required
        </p>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #pricing .container > div:last-child { grid-template-columns: 1fr !important; max-width: 400px; margin: 0 auto; }
          #pricing .container > div:last-child > div:nth-child(2) { transform: scale(1) !important; }
        }
      `}</style>
    </section>
  );
}
