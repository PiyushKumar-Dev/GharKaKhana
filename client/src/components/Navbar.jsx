import { useState, useEffect } from 'react';
import { Menu, X, ChefHat } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Menu', href: '#menu' },
    { label: 'Cooks', href: '#cooks' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Sign Up', href: '#signup' },
  ];

  const scrollTo = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      background: scrolled ? 'rgba(255,251,245,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      boxShadow: scrolled ? '0 2px 20px rgba(249,115,22,0.08)' : 'none',
      transition: 'all 0.3s ease',
      borderBottom: scrolled ? '1px solid #FDE8C8' : 'none',
    }}>
      <div className="container" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 24px',
      }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 40, height: 40, borderRadius: '12px',
            background: 'linear-gradient(135deg, #F97316, #FBBF24)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(249,115,22,0.3)',
          }}>
            <ChefHat size={22} color="#fff" />
          </div>
          <div>
            <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F97316' }}>GharKa</span>
            <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#1C1917' }}>Khana</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="nav-desktop">
          {navLinks.map(l => (
            <li key={l.label}>
              <button onClick={() => scrollTo(l.href)} style={{
                background: 'none', color: '#57534E', fontSize: '0.9rem',
                fontWeight: 500, transition: 'color 0.2s', cursor: 'pointer',
              }}
                onMouseEnter={e => e.target.style.color = '#F97316'}
                onMouseLeave={e => e.target.style.color = '#57534E'}
              >{l.label}</button>
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button onClick={() => setOpen(!open)} style={{
          background: 'none', color: '#1C1917', display: 'none',
        }} className="nav-mobile-btn">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{
          background: '#FFFBF5', borderTop: '1px solid #FDE8C8',
          padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '16px',
        }} className="nav-mobile-menu">
          {navLinks.map(l => (
            <button key={l.label} onClick={() => scrollTo(l.href)} style={{
              background: 'none', color: '#57534E', fontSize: '0.95rem',
              fontWeight: 500, textAlign: 'left', cursor: 'pointer',
            }}>{l.label}</button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
