const express = require('express');
const router = express.Router();
const Cook = require('../models/Cook');

// POST — register a new cook
router.post('/', async (req, res) => {
  try {
    const { name, cookingType, experience, availability, phone } = req.body;
    if (!name || !cookingType || !experience || !availability) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    const cook = new Cook({ name, cookingType, experience, availability, phone });
    await cook.save();
    res.status(201).json({ message: 'Welcome! Our team will reach out to verify your kitchen.', cook });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET — list all cooks (for demo dashboard)
router.get('/', async (req, res) => {
  try {
    const cooks = await Cook.find().sort({ createdAt: -1 }).limit(50);
    res.json(cooks);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
