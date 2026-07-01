import { useEffect } from 'react';

export default function useReveal() {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal, .word-reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, []);
}
