require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'] }));
app.use(express.json());

// Routes
app.use('/api/customers', require('./routes/customers'));
app.use('/api/cooks', require('./routes/cooks'));

// Health check
app.get('/', (req, res) => res.json({ status: 'GharKaKhana API running 🍱' }));

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/gharkhana';
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected to:', MONGO_URI);
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
