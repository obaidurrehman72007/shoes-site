import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
const OfficialRedirect = () => {
  const container = useRef();
  const textRef = useRef();
  const buttonRef = useRef();
  useGSAP(() => {
    gsap.to(".marquee-text", {
      xPercent: -50,
      ease: "none",
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });
    gsap.from(buttonRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 60%",
      }
    });
  }, { scope: container });
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.35;
    const y = (clientY - (top + height / 2)) * 0.35;
    gsap.to(buttonRef.current, { x, y, duration: 0.4, ease: "power2.out" });
  };
  const handleMouseLeave = () => {
    gsap.to(buttonRef.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
  };
  return (
    <section 
      ref={container} 
      className="relative h-[60vh] md:h-[80vh] w-full  flex flex-col items-center justify-center overflow-hidden"
    >
      {}
      <div className="absolute inset-0 flex items-center whitespace-nowrap opacity-[0.03] pointer-events-none select-none">
        <h2 className="marquee-text text-[30vh] font-black uppercase tracking-tighter text-black">
          JUST DO IT JUST DO IT JUST DO IT JUST DO IT JUST DO IT
        </h2>
      </div>
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <span className="text-zinc-400 font-bold uppercase tracking-[0.3em] text-[10px] mb-6">
          Ready to cop?
        </span>
        <h3 className="text-white text-5xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-12">
          Experience <br /> The <span className="italic">Original</span>
        </h3>
        {}
        <div 
          className="p-10"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <a
            ref={buttonRef}
            href="https://www.nike.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center w-40 h-40 md:w-56 md:h-56 bg-white rounded-full transition-transform active:scale-90"
          >
            <div className="absolute inset-0 rounded-full border border-black group-hover:scale-125 opacity-0 group-hover:opacity-20 transition-all duration-500" />
            <div className="text-center">
              <span className="block text-black font-black text-sm uppercase tracking-widest mb-1 group-hover:italic transition-all">
                Shop
              </span>
              <span className="block text-zinc-500 font-bold text-[10px] uppercase tracking-widest">
                Official
              </span>
            </div>
            {}
            <div className="absolute bottom-10 opacity-0 group-hover:opacity-100 group-hover:-rotate-45 transition-all duration-500 text-white text-2xl">
              →
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
export default OfficialRedirect;