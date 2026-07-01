// GET /api/stats
// These are editorial numbers — update manually when milestones change.
exports.getStats = (req, res) => {
  res.json([
    { end: 15,   suffix: "+", label: "Years of practice" },
    { end: 312,  suffix: "",  label: "Rooms delivered" },
    { end: 47,   suffix: "",  label: "Fabric partners" },
    { end: 2011, suffix: "",  label: "Est. Pune" },
  ]);
};
