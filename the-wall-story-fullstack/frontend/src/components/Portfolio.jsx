import { useEffect, useState } from 'react';
import { getPortfolio } from '../services/api';

const FALLBACK = [
  { cls: "p1", title: "The Copper House", meta: "Kalyani Nagar · Residence" },
  { cls: "p2", title: "Villa Sāra", meta: "Lonavala · Weekend Home" },
  { cls: "p3", title: "Studio Nueva", meta: "Baner · Workspace" },
  { cls: "p4", title: "The Reading Flat", meta: "Prabhat Road · Apartment" },
  { cls: "p5", title: "House of Linen", meta: "Koregaon Park · Residence" },
];

export default function Portfolio() {
  const [items, setItems] = useState(FALLBACK);

  useEffect(() => {
    getPortfolio()
      .then(res => setItems(res.data))
      .catch(() => setItems(FALLBACK));
  }, []);

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <div className="portfolio-header">
          <h2 className="portfolio-title reveal">Selected <em>rooms</em>, 2023–2026.</h2>
          <p className="portfolio-note reveal reveal-d1">A short catalogue. Full portfolio available on request.</p>
        </div>
        <div className="portfolio-grid">
          {items.map((it, i) => (
            <div
              key={i}
              className={`portfolio-item ${it.cls} reveal`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="p-visual" />
              <div className="p-index">— {String(i + 1).padStart(2, '0')}</div>
              <div className="p-overlay">
                <div className="p-title"><span>{it.title}</span></div>
                <div className="p-meta">{it.meta}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
