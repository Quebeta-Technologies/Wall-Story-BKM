const Service = require('../models/Service');

// Seed data used when DB is empty
const SEED = [
  { name: "Imported Wallpapers", desc: "Curated collections from European ateliers — hand-blocked florals, textured grasscloths, and murals that read as artwork.", color: "#C25823", order: 1 },
  { name: "Curtain Fabrics",     desc: "Linens, silks and sheers woven for how they drape, how they hold light, and how they age in a Pune summer.", color: "#8F3D14", order: 2 },
  { name: "Upholstery",          desc: "Reworked heirloom sofas and bespoke seating — new bones or old, re-covered with intent.", color: "#6B2A2A", order: 3 },
  { name: "Blinds",              desc: "Roller, Roman, Venetian and honeycomb — every window solved without the sound of chains.", color: "#2B4E4E", order: 4 },
  { name: "Artefacts",           desc: "Vessels, sculpture and small objects sourced with a point of view — the last piece a room needs.", color: "#5A4A2D", order: 5 },
  { name: "Wooden Flooring",     desc: "Engineered oak, walnut and teak in wide planks and herringbone — laid to last a generation.", color: "#7A4A28", order: 6 },
  { name: "PVC & SPC Flooring",  desc: "Waterproof, hardwearing, quiet underfoot — for kitchens, kids' rooms and everywhere real life happens.", color: "#4A5D4A", order: 7 },
  { name: "Artificial Landscaping", desc: "Balconies, terraces and walls in green that reads real — no watering, no Sundays lost.", color: "#2C3B2E", order: 8 },
  { name: "Mattress",            desc: "Sleep engineered rather than marketed — layered latex, memory and pocket-spring made to a body's brief.", color: "#3D2817", order: 9 },
  { name: "Automated Curtain Tracks", desc: "Rooms that wake and rest with you — motorised tracks, voice-linked, whisper-quiet.", color: "#1F3329", order: 10 },
];

// GET /api/services
exports.getServices = async (req, res) => {
  try {
    let services = await Service.find().sort('order');
    if (services.length === 0) {
      // Auto-seed on first run
      services = await Service.insertMany(SEED);
    }
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/services/:id
exports.getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST /api/services  (admin)
exports.createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// PUT /api/services/:id  (admin)
exports.updateService = async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// DELETE /api/services/:id  (admin)
exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
