import { useState } from 'react';
import useReveal from './hooks/useReveal';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import Nav from './components/Nav';
import ScrollHero from './components/ScrollHero';
import Marquee from './components/Marquee';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Stats from './components/Stats';
import Process from './components/Process';
import Testimonial from './components/Testimonial';
import CTA from './components/CTA';
import Footer from './components/Footer';

const marqueeItems1 = [
  { text: "The Wall Story" },
  { text: "*Interiors & Living" },
  { text: "Est. 2011" },
  { text: "Pune, *India" },
];

const marqueeItems2 = [
  { text: "*Ten disciplines" },
  { text: "One room" },
  { text: "*At a time" },
  { text: "Since 2011" },
];

export default function App() {
  const [loaded, setLoaded] = useState(false);
  useReveal();

  return (
    <>
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}
      <CustomCursor />
      <Nav />
      <ScrollHero />
      <Marquee items={marqueeItems1} />
      <Philosophy />
      <Services />
      <Marquee items={marqueeItems2} dark reverse />
      <Portfolio />
      <Stats />
      <Process />
      <Testimonial />
      <CTA />
      <Footer />
    </>
  );
}
