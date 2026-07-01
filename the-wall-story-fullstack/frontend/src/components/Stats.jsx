import { useEffect, useRef, useState } from 'react';
import { getStats } from '../services/api';

function Counter({ end, suffix = "", duration = 2000 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (t) => {
            const p = Math.min((t - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(end * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, duration]);

  return <span ref={ref}>{val}<em>{suffix}</em></span>;
}

const FALLBACK = [
  { end: 15, suffix: "+", label: "Years of practice" },
  { end: 312, suffix: "", label: "Rooms delivered" },
  { end: 47, suffix: "", label: "Fabric partners" },
  { end: 2011, suffix: "", label: "Est. Pune" },
];

export default function Stats() {
  const [stats, setStats] = useState(FALLBACK);

  useEffect(() => {
    getStats()
      .then(res => setStats(res.data))
      .catch(() => setStats(FALLBACK));
  }, []);

  return (
    <section className="stats">
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat reveal" style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="stat-number">
              <Counter end={s.end} suffix={s.suffix} />
            </div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
