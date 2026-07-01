import { useEffect, useState } from 'react';
import { getServices } from '../services/api';

const FALLBACK = [
  { name: "Imported Wallpapers", desc: "Curated collections from European ateliers — hand-blocked florals, textured grasscloths, and murals that read as artwork.", color: "#C25823" },
  { name: "Curtain Fabrics", desc: "Linens, silks and sheers woven for how they drape, how they hold light, and how they age in a Pune summer.", color: "#8F3D14" },
  { name: "Upholstery", desc: "Reworked heirloom sofas and bespoke seating — new bones or old, re-covered with intent.", color: "#6B2A2A" },
  { name: "Blinds", desc: "Roller, Roman, Venetian and honeycomb — every window solved without the sound of chains.", color: "#2B4E4E" },
  { name: "Artefacts", desc: "Vessels, sculpture and small objects sourced with a point of view — the last piece a room needs.", color: "#5A4A2D" },
  { name: "Wooden Flooring", desc: "Engineered oak, walnut and teak in wide planks and herringbone — laid to last a generation.", color: "#7A4A28" },
  { name: "PVC & SPC Flooring", desc: "Waterproof, hardwearing, quiet underfoot — for kitchens, kids' rooms and everywhere real life happens.", color: "#4A5D4A" },
  { name: "Artificial Landscaping", desc: "Balconies, terraces and walls in green that reads real — no watering, no Sundays lost.", color: "#2C3B2E" },
  { name: "Mattress", desc: "Sleep engineered rather than marketed — layered latex, memory and pocket-spring made to a body's brief.", color: "#3D2817" },
  { name: "Automated Curtain Tracks", desc: "Rooms that wake and rest with you — motorised tracks, voice-linked, whisper-quiet.", color: "#1F3329" },
];

export default function Services() {
  const [services, setServices] = useState(FALLBACK);

  useEffect(() => {
    getServices()
      .then(res => setServices(res.data))
      .catch(() => setServices(FALLBACK));
  }, []);

  return (
    <section className="services" id="services">
      <div className="services-header">
        <div className="eyebrow reveal">What we do</div>
        <h2 className="services-title reveal reveal-d1">
          Ten disciplines. <em>One room</em> at a time.
        </h2>
      </div>
      <div className="services-list">
        {services.map((s, i) => (
          <div key={i} className="service-row reveal" style={{ '--service-color': s.color }}>
            <div className="service-index">{String(i + 1).padStart(2, '0')}</div>
            <div className="service-name">
              <span className="service-swatch" />
              {s.name}
            </div>
            <div className="service-desc">{s.desc}</div>
            <div className="service-arrow"><span>→</span></div>
          </div>
        ))}
      </div>
    </section>
  );
}
