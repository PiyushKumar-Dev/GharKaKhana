import { MessageCircle, Phone, Mail } from 'lucide-react';

// Inline Instagram SVG since lucide-react v1 doesn't export it
const InstagramIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
  </svg>
);

export default function WhatsAppContact() {
  const waNumber = '919760734009'; // Replace with your WhatsApp number
  const waMessage = encodeURIComponent("Hi! I'm interested in GharKaKhana 🍱. I'd like to know more about the meal subscription.");
  const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

  return (
    <>
      {/* Section */}
      <section id="contact" className="section" style={{
        background: 'linear-gradient(135deg, #F97316 0%, #FBBF24 100%)',
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px' }}>💬</div>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: 800, color: '#fff', marginBottom: '12px' }}>
            Have Questions? Let's Chat!
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', marginBottom: '36px', fontSize: '1rem', maxWidth: '500px', margin: '0 auto 36px' }}>
            Our team is available on WhatsApp from 8 AM – 9 PM, every day.
            We typically respond within 5 minutes.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: '#25D366', color: '#fff',
              padding: '16px 36px', borderRadius: '100px',
              fontWeight: 700, fontSize: '1.05rem',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              textDecoration: 'none',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(0,0,0,0.25)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)'; }}
            >
              <MessageCircle size={22} />
              Chat on WhatsApp
            </a>

            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'rgba(255,255,255,0.2)', color: '#fff',
              padding: '16px 36px', borderRadius: '100px',
              fontWeight: 600, fontSize: '1rem',
              border: '2px solid rgba(255,255,255,0.4)',
              backdropFilter: 'blur(10px)',
            }}>
              <Phone size={18} />
              +91 9760734009
            </div>
          </div>

          {/* Social links */}
          <div style={{
            display: 'flex', gap: '20px', justifyContent: 'center',
            marginTop: '40px', flexWrap: 'wrap',
          }}>
            {[
              { icon: <Mail size={16} />, label: 'hello@gharkhana.in' },
              { icon: <InstagramIcon />, label: '@gharkhana.in' },
            ].map((s, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                color: 'rgba(255,255,255,0.8)', fontSize: '0.875rem',
              }}>
                {s.icon} {s.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Button */}
      <a href={waUrl} target="_blank" rel="noopener noreferrer" style={{
        position: 'fixed', bottom: '28px', right: '28px',
        width: '60px', height: '60px', borderRadius: '50%',
        background: '#25D366', color: '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 4px 20px rgba(37,211,102,0.5)',
        zIndex: 999, transition: 'transform 0.2s',
        textDecoration: 'none',
      }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.12)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} fill="#fff" color="#fff" />
        {/* Pulse animation */}
        <div style={{
          position: 'absolute', width: '60px', height: '60px', borderRadius: '50%',
          background: 'rgba(37,211,102,0.4)',
          animation: 'pulse-ring 2s ease-out infinite',
          zIndex: -1,
        }} />
      </a>
    </>
  );
}
