import React, { useState, useEffect, useRef } from 'react';
import { gsap } from "gsap";    
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from 'lenis';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import About from './components/About';
import Nike from './components/Nike';
import DeveloperSection from './components/DeveloperSection.jsx';
import Loader from './components/Loader';
import Shoes from './data/index.js';
gsap.registerPlugin(ScrollTrigger);
const App = () => {
  const [shoeIndex, setShoeIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const lenisInstance = useRef(null);
  const mainRef = useRef(null);
  useEffect(() => {
    if (loading) return;
    const lenis = new Lenis({
      duration: 1.2,
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisInstance.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const updateTicker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(updateTicker);
    gsap.fromTo(mainRef.current, 
      { opacity: 0, y: 100 },
      { opacity: 1, y: 0, duration: 1.5, ease: "expo.out", delay: 0.2 }
    );
    return () => {
      lenis.destroy();
      gsap.ticker.remove(updateTicker);
    };
  }, [loading]);
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [shoeIndex]);
  return (
    <>
      {loading && <Loader onFinished={() => setLoading(false)} />}
      <div 
        ref={mainRef}
        className={`min-h-screen overflow-x-hidden transition-colors duration-1000 ease-in-out md:px-20 md:py-10 ${loading ? 'opacity-0' : 'opacity-1'}`}
        style={{ backgroundColor: Shoes[shoeIndex].accentColorCode }}
      >
        <NavBar />
        <main>
          <Hero 
            shoeData={Shoes[shoeIndex]} 
            onNextShoe={() => setShoeIndex((p) => (p + 1) % Shoes.length)} 
            onPrevShoe={() => setShoeIndex((p) => (p - 1 + Shoes.length) % Shoes.length)} 
          />
          <About />
          <Nike />
          <DeveloperSection />
        </main>
      </div>
    </>
  );
};
export default App;