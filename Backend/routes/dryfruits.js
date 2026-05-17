const express = require('express');
const router = express.Router();
const Stock = require('../models/Stock');

// GET all dryfruits items
router.get('/', async (req, res) => {
  try {
    const items = await Stock.find({ category: 'dryfruits' });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add new dryfruits item
router.post('/', async (req, res) => {
  try {
    const item = new Stock({ ...req.body, category: 'dryfruits' });
    const saved = await item.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update dryfruits item
router.put('/:id', async (req, res) => {
  try {
    const updated = await Stock.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE dryfruits item
router.delete('/:id', async (req, res) => {
  try {
    await Stock.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
