import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { User, Phone, MapPin, ChefHat, Clock, Briefcase, Utensils } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API = 'http://localhost:5000/api';

const inputStyle = {
  width: '100%', padding: '13px 16px 13px 44px',
  background: '#fff', border: '2px solid #FDE8C8',
  borderRadius: '12px', fontSize: '0.9rem', color: '#1C1917',
  transition: 'border-color 0.2s', boxSizing: 'border-box',
  fontFamily: 'Poppins, sans-serif',
};

function FormField({ icon, label, children }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, color: '#57534E', marginBottom: '6px' }}>
        {label}
      </label>
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)',
          color: '#F97316', display: 'flex', alignItems: 'center', zIndex: 1,
        }}>{icon}</div>
        {children}
      </div>
    </div>
  );
}

function CustomerForm() {
  const [form, setForm] = useState({ name: '', location: '', foodPreference: 'veg', phone: '', plan: 'Veg Basic' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.location || !form.phone) {
      toast.error('Please fill all required fields.');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${API}/customers`, form);
      toast.success(res.data.message || 'Registered successfully! 🎉');
      setForm({ name: '', location: '', foodPreference: 'veg', phone: '', plan: 'Veg Basic' });
      // Redirect to dashboard after short delay to let toast show
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const select = { ...inputStyle, paddingLeft: '44px', appearance: 'none', cursor: 'pointer' };

  return (
    <form onSubmit={handleSubmit}>
      <FormField icon={<User size={16} />} label="Full Name *">
        <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Rahul Sharma"
          style={inputStyle} onFocus={e => e.target.style.borderColor = '#F97316'}
          onBlur={e => e.target.style.borderColor = '#FDE8C8'} required />
      </FormField>

      <FormField icon={<MapPin size={16} />} label="Your Location / Area *">
        <input name="location" value={form.location} onChange={handleChange} placeholder="e.g. Koramangala, Bengaluru"
          style={inputStyle} onFocus={e => e.target.style.borderColor = '#F97316'}
          onBlur={e => e.target.style.borderColor = '#FDE8C8'} required />
      </FormField>

      <FormField icon={<Utensils size={16} />} label="Food Preference *">
        <select name="foodPreference" value={form.foodPreference} onChange={handleChange} style={select}>
          <option value="veg">🌿 Vegetarian</option>
          <option value="non-veg">🍗 Non-Vegetarian</option>
          <option value="both">🥗 Both (Flexible)</option>
        </select>
      </FormField>

      <FormField icon={<Briefcase size={16} />} label="Preferred Plan">
        <select name="plan" value={form.plan} onChange={handleChange} style={select}>
          <option value="Veg Basic">Veg Basic — ₹2,500/month</option>
          <option value="Veg Premium">Veg Premium — ₹3,500/month</option>
          <option value="Custom">Custom Plan</option>
        </select>
      </FormField>

      <FormField icon={<Phone size={16} />} label="Phone Number *">
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210"
          style={inputStyle} onFocus={e => e.target.style.borderColor = '#F97316'}
          onBlur={e => e.target.style.borderColor = '#FDE8C8'} required />
      </FormField>

      <button type="submit" disabled={loading} style={{
        width: '100%', padding: '15px', borderRadius: '14px',
        background: loading ? '#FED7AA' : 'linear-gradient(135deg, #F97316, #FBBF24)',
        color: '#fff', fontWeight: 700, fontSize: '1rem', border: 'none',
        cursor: loading ? 'not-allowed' : 'pointer',
        boxShadow: '0 4px 20px rgba(249,115,22,0.3)',
        transition: 'opacity 0.2s', fontFamily: 'Poppins, sans-serif',
      }}>
        {loading ? '⏳ Submitting...' : '🍱 Get My Meals Now'}
      </button>
      <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#A8A29E', marginTop: '12px' }}>
        We'll call you within 24 hours to confirm and match you with a cook.
      </p>
    </form>
  );
}

function CookForm() {
  const [form, setForm] = useState({ name: '', cookingType: '', experience: '', availability: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.cookingType || !form.experience || !form.availability) {
      toast.error('Please fill all required fields.');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${API}/cooks`, form);
      toast.success(res.data.message || 'Welcome aboard! 👩‍🍳');
      setForm({ name: '', cookingType: '', experience: '', availability: '', phone: '' });
      // Redirect to dashboard after short delay
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const select = { ...inputStyle, paddingLeft: '44px', appearance: 'none', cursor: 'pointer' };

  return (
    <form onSubmit={handleSubmit}>
      <FormField icon={<User size={16} />} label="Your Name *">
        <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Sunita Devi"
          style={inputStyle} onFocus={e => e.target.style.borderColor = '#F97316'}
          onBlur={e => e.target.style.borderColor = '#FDE8C8'} required />
      </FormField>

      <FormField icon={<ChefHat size={16} />} label="Cooking Type / Cuisine *">
        <select name="cookingType" value={form.cookingType} onChange={handleChange} style={select} required>
          <option value="">Select cuisine type</option>
          <option value="North Indian">🍛 North Indian</option>
          <option value="South Indian">🌾 South Indian</option>
          <option value="Punjabi">🌽 Punjabi</option>
          <option value="Bengali">🐟 Bengali</option>
          <option value="Gujarati">🫘 Gujarati</option>
          <option value="Mixed Veg">🥗 Mixed Veg</option>
        </select>
      </FormField>

      <FormField icon={<Briefcase size={16} />} label="Cooking Experience *">
        <select name="experience" value={form.experience} onChange={handleChange} style={select} required>
          <option value="">Select experience</option>
          <option value="1-3 years">1–3 years</option>
          <option value="3-7 years">3–7 years</option>
          <option value="7-15 years">7–15 years</option>
          <option value="15+ years">15+ years (Expert)</option>
        </select>
      </FormField>

      <FormField icon={<Clock size={16} />} label="Availability *">
        <select name="availability" value={form.availability} onChange={handleChange} style={select} required>
          <option value="">Select availability</option>
          <option value="Morning (Lunch only)">🌅 Morning (Lunch only)</option>
          <option value="Evening (Dinner only)">🌆 Evening (Dinner only)</option>
          <option value="Both (Lunch + Dinner)">☀️ Both (Lunch + Dinner)</option>
          <option value="Weekdays only">📅 Weekdays only</option>
        </select>
      </FormField>

      <FormField icon={<Phone size={16} />} label="Phone Number">
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210"
          style={inputStyle} onFocus={e => e.target.style.borderColor = '#F97316'}
          onBlur={e => e.target.style.borderColor = '#FDE8C8'} />
      </FormField>

      <button type="submit" disabled={loading} style={{
        width: '100%', padding: '15px', borderRadius: '14px',
        background: loading ? '#FED7AA' : 'linear-gradient(135deg, #16A34A, #22C55E)',
        color: '#fff', fontWeight: 700, fontSize: '1rem', border: 'none',
        cursor: loading ? 'not-allowed' : 'pointer',
        boxShadow: '0 4px 20px rgba(22,163,74,0.3)',
        transition: 'opacity 0.2s', fontFamily: 'Poppins, sans-serif',
      }}>
        {loading ? '⏳ Submitting...' : '👩‍🍳 Join as a Home Cook'}
      </button>
      <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#A8A29E', marginTop: '12px' }}>
        Our team will visit to verify your kitchen within 48 hours.
      </p>
    </form>
  );
}

export default function SignupForms() {
  const [tab, setTab] = useState('customer');

  return (
    <section id="signup" className="section" style={{
      background: 'linear-gradient(180deg, #FFF7ED 0%, #FFFBF5 100%)',
    }}>
      <div className="container">
        <div style={{ textAlign: 'center' }}>
          <div className="tag">📝 Sign Up</div>
          <h2 className="section-title">Join GharKaKhana Today</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 40px' }}>
            Whether you're hungry or love to cook — we'd love to have you.
          </p>
        </div>

        {/* Form Card */}
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          {/* Tab Switcher */}
          <div style={{
            display: 'flex', background: '#FFF7ED', borderRadius: '16px',
            padding: '6px', marginBottom: '32px', border: '2px solid #FDE8C8',
          }}>
            {[
              { key: 'customer', label: '🍽️ I want Meals', desc: 'Get daily home food' },
              { key: 'cook', label: '👩‍🍳 I want to Cook', desc: 'Earn from home' },
            ].map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{
                flex: 1, padding: '14px 20px', borderRadius: '12px',
                border: 'none', cursor: 'pointer',
                background: tab === t.key
                  ? t.key === 'customer'
                    ? 'linear-gradient(135deg, #F97316, #FBBF24)'
                    : 'linear-gradient(135deg, #16A34A, #22C55E)'
                  : 'transparent',
                color: tab === t.key ? '#fff' : '#78716C',
                fontWeight: 600, fontSize: '0.9rem',
                boxShadow: tab === t.key ? '0 4px 15px rgba(0,0,0,0.1)' : 'none',
                transition: 'all 0.3s ease', fontFamily: 'Poppins, sans-serif',
              }}>
                <div>{t.label}</div>
                <div style={{ fontSize: '0.7rem', opacity: tab === t.key ? 0.85 : 0.6, marginTop: '2px' }}>{t.desc}</div>
              </button>
            ))}
          </div>

          {/* Form Container */}
          <div style={{
            background: '#fff', borderRadius: '24px', padding: '36px',
            border: '1px solid #FDE8C8', boxShadow: '0 8px 32px rgba(249,115,22,0.08)',
          }}>
            {tab === 'customer' ? <CustomerForm /> : <CookForm />}
          </div>
        </div>
      </div>
    </section>
  );
}
