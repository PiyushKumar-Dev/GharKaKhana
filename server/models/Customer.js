const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  foodPreference: { type: String, required: true, enum: ['veg', 'non-veg', 'both'] },
  phone: { type: String, required: true, trim: true },
  plan: { type: String, default: 'Veg Basic' },
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
