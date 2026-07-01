export default function Marquee({ items, dark = false, reverse = false }) {
  const doubled = [...items, ...items];
  return (
    <div className={`marquee ${dark ? 'dark' : ''} ${reverse ? 'reverse' : ''}`}>
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <div key={i} className="marquee-item">
            {item.text.split('/').map((part, j, arr) => (
              <span key={j} style={{ display: 'contents' }}>
                {part.includes('*') ? <em>{part.replace('*', '')}</em> : part}
                {j < arr.length - 1 && <span className="marquee-star">✦</span>}
              </span>
            ))}
            <span className="marquee-star">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
