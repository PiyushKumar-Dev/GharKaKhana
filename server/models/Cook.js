const mongoose = require('mongoose');

const cookSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  cookingType: { type: String, required: true, trim: true },
  experience: { type: String, required: true },
  availability: { type: String, required: true },
  phone: { type: String, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Cook', cookSchema);
