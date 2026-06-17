import { Star, MapPin } from 'lucide-react';

const cooks = [
  {
    name: 'Sunita Aunty',
    emoji: '👩‍🍳',
    type: 'North Indian',
    typeEmoji: '🍛',
    location: 'Koramangala, Bengaluru',
    rating: 4.9,
    reviews: 124,
    experience: '12 years',
    speciality: 'Dal Makhani, Paneer Dishes',
    capacity: '5 customers',
    color: '#FED7AA',
    accent: '#F97316',
    available: true,
  },
  {
    name: 'Lakshmi Akka',
    emoji: '👩',
    type: 'South Indian',
    typeEmoji: '🌾',
    location: 'Indiranagar, Bengaluru',
    rating: 4.8,
    reviews: 98,
    experience: '8 years',
    speciality: 'Sambar, Rasam, Rice Dishes',
    capacity: '4 customers',
    color: '#FEF3C7',
    accent: '#FBBF24',
    available: true,
  },
  {
    name: 'Meera Didi',
    emoji: '🧕',
    type: 'Punjabi',
    typeEmoji: '🌽',
    location: 'HSR Layout, Bengaluru',
    rating: 5.0,
    reviews: 67,
    experience: '15 years',
    speciality: 'Makki Roti, Sarson Saag, Rajma',
    capacity: '3 customers',
    color: '#DCFCE7',
    accent: '#16A34A',
    available: false,
  },
  {
    name: 'Geetha Aunty',
    emoji: '👵',
    type: 'Mixed Veg',
    typeEmoji: '🥗',
    location: 'Whitefield, Bengaluru',
    rating: 4.7,
    reviews: 143,
    experience: '20 years',
    speciality: 'Seasonal Veggies, Light Meals',
    capacity: '5 customers',
    color: '#F5F3FF',
    accent: '#7C3AED',
    available: true,
  },
];

export default function CookProfiles() {
  return (
    <section id="cooks" className="section" style={{
      background: 'linear-gradient(180deg, #FFFBF5 0%, #FFF7ED 100%)',
    }}>
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <div className="tag">👩‍🍳 Our Cooks</div>
          <h2 className="section-title">Meet Your Home Cooks</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 56px' }}>
            Every cook is personally verified, trained on hygiene standards, and passionate about home cooking.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px',
        }}>
          {cooks.map((cook, i) => (
            <div key={i} style={{
              background: '#fff', borderRadius: '24px',
              border: '1px solid #FDE8C8',
              overflow: 'hidden',
              boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
              transition: 'transform 0.3s, box-shadow 0.3s',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = `0 16px 40px ${cook.accent}22`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
              }}
            >
              {/* Cook Avatar */}
              <div style={{
                background: cook.color, height: '120px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '4rem', position: 'relative',
              }}>
                {cook.emoji}
                {/* Availability badge */}
                <div style={{
                  position: 'absolute', top: '12px', right: '12px',
                  width: '12px', height: '12px', borderRadius: '50%',
                  background: cook.available ? '#16A34A' : '#EF4444',
                  border: '2px solid #fff',
                  boxShadow: cook.available ? '0 0 0 3px rgba(22,163,74,0.2)' : 'none',
                }} />
              </div>

              <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1C1917', marginBottom: '2px' }}>
                      {cook.name}
                    </h3>
                    <span style={{
                      fontSize: '0.72rem', background: cook.color, color: cook.accent,
                      fontWeight: 600, padding: '2px 8px', borderRadius: '100px',
                    }}>{cook.typeEmoji} {cook.type}</span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', justifyContent: 'flex-end' }}>
                      <Star size={13} fill="#FBBF24" color="#FBBF24" />
                      <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1C1917' }}>{cook.rating}</span>
                    </div>
                    <span style={{ fontSize: '0.65rem', color: '#A8A29E' }}>{cook.reviews} reviews</span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '12px' }}>
                  <MapPin size={12} color="#A8A29E" />
                  <span style={{ fontSize: '0.75rem', color: '#78716C' }}>{cook.location}</span>
                </div>

                <div style={{ borderTop: '1px solid #FDE8C8', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.72rem', color: '#A8A29E' }}>Experience</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#57534E' }}>{cook.experience}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.72rem', color: '#A8A29E' }}>Capacity</span>
                    <span style={{ fontSize: '0.72rem', fontWeight: 600, color: '#57534E' }}>{cook.capacity}</span>
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <span style={{ fontSize: '0.7rem', color: '#A8A29E' }}>Speciality: </span>
                    <span style={{ fontSize: '0.7rem', fontWeight: 500, color: '#57534E' }}>{cook.speciality}</span>
                  </div>
                </div>

                {/* Verified Badge */}
                <div style={{
                  marginTop: '14px', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span className="badge-verified">✅ Verified Kitchen</span>
                  <span style={{
                    fontSize: '0.7rem', fontWeight: 600,
                    color: cook.available ? '#16A34A' : '#EF4444',
                  }}>{cook.available ? '🟢 Available' : '🔴 Full'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <p style={{ color: '#78716C', fontSize: '0.875rem', marginBottom: '16px' }}>
            50+ verified home cooks across Bengaluru. More cities coming soon.
          </p>
          <button className="btn btn-outline" onClick={() => document.getElementById('signup')?.scrollIntoView({ behavior: 'smooth' })}>
            Get Matched with a Cook Near You
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1000px) {
          #cooks .container > div:nth-child(2) { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #cooks .container > div:nth-child(2) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
