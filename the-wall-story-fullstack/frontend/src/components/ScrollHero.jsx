import { useEffect, useRef, useState } from 'react';

const chapters = [
  {
    mark: "Chapter I  ·  The Room",
    title: <>Every wall keeps a <em>secret</em>.</>,
    sub: "Ours is a studio that listens to them before drawing a single line."
  },
  {
    mark: "Chapter II  ·  The Material",
    title: <>Nothing here is <em>catalogue</em>.</>,
    sub: "Fabrics from mills that still weave by hand. Wood with a forest's name."
  },
  {
    mark: "Chapter III  ·  The Craft",
    title: <>Built by hands that <em>remember</em>.</>,
    sub: "Upholsterers, carpenters, weavers — the ones who work in decades."
  },
  {
    mark: "Since 2011  ·  Pune",
    title: <>Welcome to <em>The Wall Story</em>.</>,
    sub: "Keep scrolling. The next room is waiting."
  },
];

export default function ScrollHero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const placeholderRef = useRef(null);
  const progressRef = useRef(null);
  const hintRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onLoaded = () => {
      setVideoReady(true);
      if (placeholderRef.current) placeholderRef.current.style.display = 'none';
      video.style.display = 'block';
      video.pause();
    };
    video.addEventListener('loadedmetadata', onLoaded);
    return () => video.removeEventListener('loadedmetadata', onLoaded);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ticking = false;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      let progress = -rect.top / total;
      progress = Math.max(0, Math.min(1, progress));

      const v = videoRef.current;
      if (videoReady && v && v.duration) {
        v.currentTime = progress * v.duration;
      }

      if (progressRef.current) {
        progressRef.current.style.width = (progress * 100) + '%';
      }

      if (hintRef.current) {
        hintRef.current.style.opacity = progress > 0.02 ? '0' : '1';
      }

      let ch = 0;
      if (progress >= 0.72) ch = 3;
      else if (progress >= 0.48) ch = 2;
      else if (progress >= 0.24) ch = 1;
      setActiveChapter(ch);

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [videoReady]);

  return (
    <section className="scroll-hero" ref={sectionRef} id="hero">
      <div className="scroll-hero-sticky">
        <div className="video-placeholder" ref={placeholderRef}>
          <div className="placeholder-note">— your scroll video will appear here —</div>
        </div>

        {/*
          ADD YOUR VIDEO:
          Set src="/path/to/your-video.mp4"
          Recommended: MP4, 1080p, 8-15 seconds, silent, smooth camera movement.
        */}
        <video
          ref={videoRef}
          className="scroll-video"
          src=""
          muted
          playsInline
          preload="auto"
          style={{ display: 'none' }}
        />

        <div className="hero-vignette" />
        <div className="hero-noise" />

        <div className="progress-rail">
          <div className="progress-fill" ref={progressRef} />
        </div>

        <div className="chapter-indicator">
          {chapters.map((c, i) => (
            <div key={i} className={`chapter-dot ${activeChapter === i ? 'active' : ''}`}>
              {String(i + 1).padStart(2, '0')}
            </div>
          ))}
        </div>

        <div className="hero-overlay">
          {chapters.map((c, i) => (
            <div
              key={i}
              className={`hero-frame ${activeChapter === i ? 'active' : (i < activeChapter ? 'exiting' : '')}`}
            >
              <div className="chapter-mark">{c.mark}</div>
              <h1 className="hero-title">{c.title}</h1>
              <p className="hero-sub">{c.sub}</p>
            </div>
          ))}
        </div>

        <div className="scroll-hint" ref={hintRef}>Scroll</div>
      </div>
    </section>
  );
}
