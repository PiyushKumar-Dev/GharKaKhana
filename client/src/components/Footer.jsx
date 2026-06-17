import { ChefHat } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const year = new Date().getFullYear();

  const links = {
    'Platform': ['How It Works', 'Menu', 'Pricing', 'Cook Profiles'],
    'Join Us': ['Get Meals', 'Become a Cook', 'Refer a Friend', 'Corporate Plans'],
    'Company': ['About Us', 'Blog', 'Careers', 'Press'],
    'Support': ['FAQ', 'Contact', 'WhatsApp', 'Privacy Policy'],
  };

  const sectionMap = {
    'How It Works': 'how-it-works', 'Menu': 'menu', 'Pricing': 'pricing',
    'Cook Profiles': 'cooks', 'Get Meals': 'signup', 'Become a Cook': 'signup',
    'Contact': 'contact', 'WhatsApp': 'contact',
  };

  return (
    <footer style={{
      background: '#1C1917', color: '#A8A29E', paddingTop: '60px', paddingBottom: '28px',
    }}>
      <div className="container">
        <div style={{
          display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
          gap: '40px', marginBottom: '48px',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: 40, height: 40, borderRadius: '12px',
                background: 'linear-gradient(135deg, #F97316, #FBBF24)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <ChefHat size={22} color="#fff" />
              </div>
              <div>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#F97316' }}>GharKa</span>
                <span style={{ fontSize: '1.1rem', fontWeight: 800, color: '#fff' }}>Khana</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.7, maxWidth: '280px', color: '#78716C' }}>
              Connecting home cooks with food lovers. Fresh, affordable, hyperlocal home food — delivered or picked up daily.
            </p>
            <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
              {['🏠 Hyperlocal', '✅ Verified', '🔄 Backup Guarantee'].map(b => (
                <span key={b} style={{
                  fontSize: '0.65rem', background: '#292524',
                  color: '#A8A29E', padding: '4px 8px', borderRadius: '6px', fontWeight: 500,
                }}>{b}</span>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 style={{ color: '#fff', fontWeight: 700, fontSize: '0.875rem', marginBottom: '16px' }}>
                {title}
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {items.map(item => (
                  <li key={item}>
                    <button onClick={() => sectionMap[item] ? scrollTo(sectionMap[item]) : null} style={{
                      background: 'none', color: '#78716C', fontSize: '0.8rem',
                      cursor: 'pointer', transition: 'color 0.2s', textAlign: 'left',
                    }}
                      onMouseEnter={e => e.target.style.color = '#F97316'}
                      onMouseLeave={e => e.target.style.color = '#78716C'}
                    >{item}</button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid #292524', paddingTop: '24px',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '12px',
        }}>
          <p style={{ fontSize: '0.8rem', color: '#57534E' }}>
            © {year} GharKaKhana. Made with ❤️ for homemade food lovers.
          </p>
          <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', color: '#57534E', alignItems: 'center' }}>
            <span>🏙️ Currently in Bengaluru</span>
            <span>•</span>
            <Link to="/dashboard" style={{ color: '#57534E', textDecoration: 'none', transition: 'color 0.2s' }} 
              onMouseEnter={e => e.target.style.color = '#F97316'}
              onMouseLeave={e => e.target.style.color = '#57534E'}>
              Admin Login
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          footer .container > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          footer .container > div:first-child { grid-template-columns: 1fr !important; }
          footer .container > div:last-child { flex-direction: column; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
