const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');

// POST — register a new customer
router.post('/', async (req, res) => {
  try {
    const { name, location, foodPreference, phone, plan } = req.body;
    if (!name || !location || !foodPreference || !phone) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    const customer = new Customer({ name, location, foodPreference, phone, plan });
    await customer.save();
    res.status(201).json({ message: 'Thank you! We will contact you soon.', customer });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET — list all customers (for demo dashboard)
router.get('/', async (req, res) => {
  try {
    const customers = await Customer.find().sort({ createdAt: -1 }).limit(50);
    res.json(customers);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;
