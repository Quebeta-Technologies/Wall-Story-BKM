import { useEffect, useRef } from 'react';

const steps = [
  { num: "— i", name: "Listening", desc: "A long first visit. We look at how you use the room, not just the room. Nothing is drawn yet." },
  { num: "— ii", name: "Sourcing", desc: "Fabrics pulled, floors sampled, artefacts held. You approve the material before we design around it." },
  { num: "— iii", name: "Making", desc: "Upholsterers, carpenters and installers under one project lead. Site meetings, weekly." },
  { num: "— iv", name: "Handover", desc: "A walk-through, a care guide, and a photograph for our archive. Then you live in it." },
];

export default function Process() {
  const gridRef = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => e.isIntersecting && e.target.classList.add('in'));
    }, { threshold: 0.2 });
    if (gridRef.current) io.observe(gridRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className="process">
      <div className="container">
        <h2 className="process-title reveal">How a room <em>arrives</em>.</h2>
        <div className="process-grid" ref={gridRef}>
          {steps.map((s, i) => (
            <div key={i} className="process-step reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="process-num">{s.num}</div>
              <div className="process-name">{s.name}</div>
              <div className="process-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
