const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  name: { type: String, required: true },
  actualQty: { type: Number, required: true },
  remainingQty: { type: Number, required: true },
  unit: { type: String, default: 'pcs' },
  category: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Stock', stockSchema);
