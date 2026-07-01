const Portfolio = require('../models/Portfolio');

const SEED = [
  { cls: "p1", title: "The Copper House",  meta: "Kalyani Nagar · Residence",    order: 1 },
  { cls: "p2", title: "Villa Sāra",         meta: "Lonavala · Weekend Home",       order: 2 },
  { cls: "p3", title: "Studio Nueva",       meta: "Baner · Workspace",             order: 3 },
  { cls: "p4", title: "The Reading Flat",   meta: "Prabhat Road · Apartment",      order: 4 },
  { cls: "p5", title: "House of Linen",     meta: "Koregaon Park · Residence",     order: 5 },
];

// GET /api/portfolio
exports.getPortfolio = async (req, res) => {
  try {
    let items = await Portfolio.find().sort('order');
    if (items.length === 0) {
      items = await Portfolio.insertMany(SEED);
    }
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/portfolio/:id
exports.getPortfolioItem = async (req, res) => {
  try {
    const item = await Portfolio.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/portfolio  (admin)
exports.createPortfolioItem = async (req, res) => {
  try {
    const item = await Portfolio.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/portfolio/:id  (admin)
exports.updatePortfolioItem = async (req, res) => {
  try {
    const item = await Portfolio.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/portfolio/:id  (admin)
exports.deletePortfolioItem = async (req, res) => {
  try {
    const item = await Portfolio.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
