const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  meta:     { type: String, required: true },   // "Kalyani Nagar · Residence"
  cls:      { type: String, required: true },   // "p1" … "p5" (CSS grid class)
  imageUrl: { type: String, default: '' },
  order:    { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);
