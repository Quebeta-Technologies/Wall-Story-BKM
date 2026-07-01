import { useEffect, useState } from 'react';

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => {
      i += Math.floor(Math.random() * 8) + 3;
      if (i >= 100) {
        i = 100;
        clearInterval(iv);
        setTimeout(() => {
          setDone(true);
          setTimeout(onDone, 1200);
        }, 400);
      }
      setCount(i);
    }, 80);
    return () => clearInterval(iv);
  }, [onDone]);

  const title = "The Wall Story".split("");

  return (
    <div className={`preloader ${done ? 'done' : ''}`}>
      <div className="preloader-title">
        {title.map((ch, i) => {
          const style = { animationDelay: `${0.2 + i * 0.045}s` };
          if (ch === " ") return <span key={i} style={style}>&nbsp;</span>;
          if (i >= title.length - 5) return <em key={i} style={style}>{ch}</em>;
          return <span key={i} style={style}>{ch}</span>;
        })}
      </div>
      <div className="preloader-counter">{String(count).padStart(3, '0')}</div>
    </div>
  );
}
