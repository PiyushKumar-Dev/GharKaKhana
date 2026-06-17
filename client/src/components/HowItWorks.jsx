import { useState } from 'react';
import { CreditCard, MapPin, Package, Users, ChefHat, IndianRupee } from 'lucide-react';

const customerSteps = [
  {
    icon: <CreditCard size={28} />, emoji: '💳',
    title: 'Subscribe Monthly',
    desc: 'Choose your meal plan starting at ₹2500/month. Veg or premium — flexible options.',
  },
  {
    icon: <MapPin size={28} />, emoji: '📍',
    title: 'Get Matched Nearby',
    desc: 'We match you with a verified home cook within 1 km of your location.',
  },
  {
    icon: <Package size={28} />, emoji: '🍱',
    title: 'Receive Daily Meals',
    desc: 'Fresh, hot meals at your door every day — or pick up directly from your cook.',
  },
];

const cookSteps = [
  {
    icon: <Users size={28} />, emoji: '📝',
    title: 'Join the Platform',
    desc: 'Register your home kitchen. We verify and onboard you within 48 hours.',
  },
  {
    icon: <ChefHat size={28} />, emoji: '👩‍🍳',
    title: 'Cook for 3–5 Users',
    desc: 'Receive a fixed daily order from 3 to 5 nearby subscribers. Cook comfortably at home.',
  },
  {
    icon: <IndianRupee size={28} />, emoji: '💰',
    title: 'Earn Monthly Income',
    desc: 'Earn ₹5,000–₹15,000 per month from the comfort of your own kitchen.',
  },
];

export default function HowItWorks() {
  const [tab, setTab] = useState('customer');
  const steps = tab === 'customer' ? customerSteps : cookSteps;

  return (
    <section id="how-it-works" className="section" style={{
      background: 'linear-gradient(180deg, #FFFBF5 0%, #FFF7ED 100%)',
    }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="tag">💡 How It Works</div>
        <h2 className="section-title">Simple. Local. Delicious.</h2>
        <p className="section-subtitle" style={{ margin: '0 auto 40px' }}>
          Whether you're looking for daily meals or want to earn by cooking — GharKaKhana makes it effortless.
        </p>

        {/* Tab Switcher */}
        <div style={{
          display: 'inline-flex', background: '#FFF7ED', borderRadius: '100px',
          padding: '6px', marginBottom: '56px', border: '2px solid #FDE8C8',
        }}>
          {[
            { key: 'customer', label: '🍽️ I want Meals', },
            { key: 'cook', label: '👩‍🍳 I want to Cook', },
          ].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              padding: '12px 28px', borderRadius: '100px', fontWeight: 600,
              fontSize: '0.9rem', transition: 'all 0.3s ease', cursor: 'pointer',
              border: 'none',
              background: tab === t.key ? 'linear-gradient(135deg, #F97316, #FBBF24)' : 'transparent',
              color: tab === t.key ? '#fff' : '#78716C',
              boxShadow: tab === t.key ? '0 4px 15px rgba(249,115,22,0.3)' : 'none',
            }}>{t.label}</button>
          ))}
        </div>

        {/* Steps */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px',
          position: 'relative',
        }}>
          {/* Connector line */}
          <div style={{
            position: 'absolute', top: '52px', left: '20%', right: '20%',
            height: '2px',
            background: 'linear-gradient(90deg, #F97316, #FBBF24)',
            zIndex: 0, opacity: 0.3,
          }} />

          {steps.map((step, i) => (
            <div key={i} style={{
              background: '#fff', borderRadius: '24px', padding: '36px 28px',
              boxShadow: '0 4px 24px rgba(249,115,22,0.08)',
              border: '1px solid #FDE8C8', position: 'relative', zIndex: 1,
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(249,115,22,0.15)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(249,115,22,0.08)';
              }}
            >
              {/* Step Number */}
              <div style={{
                position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%)',
                width: '28px', height: '28px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #F97316, #FBBF24)',
                color: '#fff', fontSize: '0.8rem', fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(249,115,22,0.3)',
              }}>{i + 1}</div>

              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{step.emoji}</div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '10px', color: '#1C1917' }}>
                {step.title}
              </h3>
              <p style={{ fontSize: '0.875rem', color: '#78716C', lineHeight: 1.65 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #how-it-works .container > div:last-child { grid-template-columns: 1fr !important; }
          #how-it-works .container > div:last-child > div:first-child { display: none; }
        }
      `}</style>
    </section>
  );
}
