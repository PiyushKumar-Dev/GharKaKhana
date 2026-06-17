const weekMenu = [
  { day: 'Monday', emoji: '🌿', items: ['Dal Tadka', '2 Roti', 'Aloo Gobi', 'Rice'], special: 'Dal Day' },
  { day: 'Tuesday', emoji: '🍛', items: ['Rajma', '2 Roti', 'Mix Veg', 'Rice'], special: 'Protein Rich' },
  { day: 'Wednesday', emoji: '🥗', items: ['Kadhi', '2 Roti', 'Bhindi Fry', 'Rice'], special: 'Light Meal' },
  { day: 'Thursday', emoji: '🍲', items: ['Chole', '2 Roti', 'Palak Paneer', 'Rice'], special: 'Paneer Day' },
  { day: 'Friday', emoji: '🌾', items: ['Moong Dal', '2 Roti', 'Jeera Aloo', 'Rice'], special: 'Light & Healthy' },
  { day: 'Saturday', emoji: '🎉', items: ['Chana Masala', '2 Roti', 'Matar Paneer', 'Rice + Kheer'], special: 'Weekend Special' },
  { day: 'Sunday', emoji: '👑', items: ['Dal Makhani', '2 Roti', 'Shahi Veg', 'Rice + Sweet'], special: 'Sunday Feast' },
];

export default function MenuSection() {
  return (
    <section id="menu" className="section" style={{ background: '#FFFBF5' }}>
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <div className="tag">🍱 Weekly Menu</div>
          <h2 className="section-title">Homemade. Fixed. Consistent.</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 48px' }}>
            A thoughtfully curated weekly menu — so you never have to wonder what's for lunch.
            Fresh, balanced, and cooked just like home.
          </p>
        </div>

        {/* Menu Grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '12px',
          marginBottom: '40px',
        }}>
          {weekMenu.map((day, i) => (
            <div key={i} style={{
              background: i === 6 ? 'linear-gradient(135deg, #F97316, #FBBF24)' : '#fff',
              borderRadius: '20px', padding: '20px 14px',
              border: i === 6 ? 'none' : '1px solid #FDE8C8',
              boxShadow: i === 6 ? '0 8px 24px rgba(249,115,22,0.25)' : '0 2px 12px rgba(0,0,0,0.04)',
              transition: 'transform 0.25s, box-shadow 0.25s',
              cursor: 'default', textAlign: 'center',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = i === 6
                  ? '0 16px 40px rgba(249,115,22,0.35)'
                  : '0 8px 28px rgba(249,115,22,0.12)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = i === 6
                  ? '0 8px 24px rgba(249,115,22,0.25)'
                  : '0 2px 12px rgba(0,0,0,0.04)';
              }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{day.emoji}</div>
              <div style={{
                fontSize: '0.7rem', fontWeight: 800, letterSpacing: '0.5px',
                color: i === 6 ? 'rgba(255,255,255,0.8)' : '#F97316',
                textTransform: 'uppercase', marginBottom: '10px',
              }}>{day.day}</div>
              <ul style={{ textAlign: 'left', paddingLeft: 0 }}>
                {day.items.map((item, j) => (
                  <li key={j} style={{
                    fontSize: '0.72rem', color: i === 6 ? 'rgba(255,255,255,0.9)' : '#57534E',
                    padding: '3px 0', borderBottom: j < day.items.length - 1
                      ? `1px solid ${i === 6 ? 'rgba(255,255,255,0.2)' : '#FDE8C8'}` : 'none',
                    fontWeight: j === 0 ? 600 : 400,
                    listStyle: 'none',
                  }}>
                    {j === 0 ? '🥣' : j === 1 ? '🫓' : j === 2 ? '🥬' : '🍚'} {item}
                  </li>
                ))}
              </ul>
              <div style={{
                marginTop: '10px', fontSize: '0.65rem', fontWeight: 700,
                background: i === 6 ? 'rgba(255,255,255,0.2)' : '#FFF7ED',
                color: i === 6 ? '#fff' : '#F97316',
                borderRadius: '100px', padding: '3px 8px', display: 'inline-block',
              }}>{day.special}</div>
            </div>
          ))}
        </div>

        {/* Info Strips */}
        <div style={{
          display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap',
        }}>
          {[
            { icon: '📋', text: 'Fixed weekly menu — no surprises' },
            { icon: '🥦', text: '100% fresh ingredients daily' },
            { icon: '🔁', text: 'Consistent quality, every day' },
            { icon: '🧑‍🍳', text: 'Cooked fresh every morning' },
          ].map((item, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              background: '#FFF7ED', border: '1px solid #FDE8C8',
              borderRadius: '100px', padding: '10px 20px',
              fontSize: '0.85rem', color: '#57534E', fontWeight: 500,
            }}>
              <span style={{ fontSize: '1rem' }}>{item.icon}</span>
              {item.text}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          #menu .container > div:nth-child(2) { grid-template-columns: repeat(4, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #menu .container > div:nth-child(2) { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
