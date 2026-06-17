import { ArrowRight, Utensils, Star } from 'lucide-react';

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #FFF7ED 0%, #FFFBF5 40%, #FEF9EE 100%)',
      display: 'flex', alignItems: 'center',
      paddingTop: '80px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Background decoration */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '-50px', left: '-80px',
        width: '350px', height: '350px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(251,191,36,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px',
        alignItems: 'center', padding: '60px 24px',
      }}>
        {/* Left Content */}
        <div style={{ animation: 'fadeInUp 0.7s ease' }}>
          <div className="tag">🏠 Hyperlocal Food Platform</div>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3.2rem)',
            fontWeight: 900, lineHeight: 1.15,
            color: '#1C1917', marginBottom: '20px',
          }}>
            Ghar jaisa khana,{' '}
            <span style={{
              background: 'linear-gradient(135deg, #F97316, #FBBF24)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>from a trusted kitchen near you</span>
          </h1>
          <p style={{
            fontSize: '1.1rem', color: '#57534E', marginBottom: '36px',
            lineHeight: 1.7, maxWidth: '480px',
          }}>
            Affordable, healthy, home-cooked meals — delivered or picked up locally.
            Subscribe monthly and enjoy <strong>daily fresh meals</strong> from a verified home cook in your area.
          </p>

          {/* Stats */}
          <div style={{ display: 'flex', gap: '32px', marginBottom: '40px' }}>
            {[
              { num: '50+', label: 'Home Cooks' },
              { num: '500+', label: 'Happy Customers' },
              { num: '₹83/day', label: 'Starting Price' },
            ].map(s => (
              <div key={s.label}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#F97316' }}>{s.num}</div>
                <div style={{ fontSize: '0.8rem', color: '#78716C', fontWeight: 500 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => scrollTo('signup')}
              style={{ fontSize: '1rem', padding: '16px 32px' }}>
              <Utensils size={18} /> Get Meals
            </button>
            <button className="btn btn-outline" onClick={() => scrollTo('signup')}
              style={{ fontSize: '1rem', padding: '16px 32px' }}>
              Become a Home Cook <ArrowRight size={18} />
            </button>
          </div>

          {/* Social proof */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '12px', marginTop: '32px',
          }}>
            <div style={{ display: 'flex' }}>
              {['👩', '👨', '👩', '👨'].map((e, i) => (
                <div key={i} style={{
                  width: 36, height: 36, borderRadius: '50%', border: '3px solid #FFF7ED',
                  background: `hsl(${20 + i * 15}, 80%, 70%)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1rem', marginLeft: i > 0 ? '-10px' : '0',
                  zIndex: 4 - i,
                }}>{e}</div>
              ))}
            </div>
            <div>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#FBBF24" color="#FBBF24" />)}
              </div>
              <span style={{ fontSize: '0.8rem', color: '#78716C', fontWeight: 500 }}>
                Loved by 500+ customers
              </span>
            </div>
          </div>
        </div>

        {/* Right — Visual */}
        <div style={{
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          animation: 'float 4s ease-in-out infinite',
        }}>
          <div style={{
            width: '380px', height: '380px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #FED7AA, #FEF3C7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 20px 60px rgba(249,115,22,0.2)',
            position: 'relative',
          }}>
            <div style={{ fontSize: '130px', textAlign: 'center', lineHeight: 1 }}>🍱</div>

            {/* Floating badges */}
            <div style={{
              position: 'absolute', top: '20px', right: '-20px',
              background: '#fff', borderRadius: '16px', padding: '12px 16px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <span style={{ fontSize: '1.2rem' }}>✅</span>
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#1C1917' }}>Verified Kitchen</div>
                <div style={{ fontSize: '0.65rem', color: '#78716C' }}>FSSAI Certified</div>
              </div>
            </div>

            <div style={{
              position: 'absolute', bottom: '30px', left: '-20px',
              background: '#fff', borderRadius: '16px', padding: '12px 16px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
              display: 'flex', alignItems: 'center', gap: '8px',
            }}>
              <span style={{ fontSize: '1.2rem' }}>🕐</span>
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#1C1917' }}>Daily Fresh</div>
                <div style={{ fontSize: '0.65rem', color: '#78716C' }}>Cooked every morning</div>
              </div>
            </div>

            <div style={{
              position: 'absolute', top: '50%', left: '-30px', transform: 'translateY(-50%)',
              background: 'linear-gradient(135deg, #F97316, #FBBF24)',
              borderRadius: '16px', padding: '12px 16px', color: '#fff',
              boxShadow: '0 8px 24px rgba(249,115,22,0.3)',
            }}>
              <div style={{ fontSize: '0.7rem', fontWeight: 700 }}>Starting</div>
              <div style={{ fontSize: '1rem', fontWeight: 900 }}>₹2500/mo</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
        animation: 'float 2s ease-in-out infinite',
      }}>
        <span style={{ fontSize: '0.75rem', color: '#A8A29E', fontWeight: 500 }}>Scroll to explore</span>
        <div style={{ width: '20px', height: '30px', border: '2px solid #F97316', borderRadius: '10px',
          display: 'flex', justifyContent: 'center', paddingTop: '4px' }}>
          <div style={{ width: '4px', height: '8px', background: '#F97316', borderRadius: '2px',
            animation: 'float 1.5s ease-in-out infinite' }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #home > .container { grid-template-columns: 1fr !important; gap: 40px !important; padding: 40px 16px !important; text-align: center; }
          #home > .container > div:last-child { display: none; }
          #home > .container > div:first-child > div:nth-child(3) { justify-content: center; }
          #home > .container > div:first-child > div:nth-child(5) { justify-content: center; }
        }
      `}</style>
    </section>
  );
}
