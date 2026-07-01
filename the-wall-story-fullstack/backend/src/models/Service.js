const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name:  { type: String, required: true },
  desc:  { type: String, required: true },
  color: { type: String, default: '#C25823' },
  order: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
