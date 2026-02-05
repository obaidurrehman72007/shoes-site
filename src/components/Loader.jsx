import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
const Loader = ({ onFinished }) => {
  const counterRef = useRef();
  const loaderRef = useRef();
  const progressWrap = useRef();
  useEffect(() => {
    const tl = gsap.timeline();
    let obj = { value: 0 };
    tl.to(obj, {
      value: 100,
      duration: 2,
      ease: "power4.inOut",
      onUpdate: () => {
        if (counterRef.current) {
          counterRef.current.textContent = Math.floor(obj.value);
        }
      }
    });
    tl.fromTo(".loader-text", 
      { y: 50, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 0.8, ease: "expo.out" }, 
      "-=1.5"
    );
    tl.to(loaderRef.current, {
      yPercent: -100,
      duration: 1.2,
      ease: "expo.inOut",
      onComplete: () => onFinished()
    });
    tl.to(".loader-content", {
      scale: 0.8,
      opacity: 0,
      duration: 1,
      ease: "expo.inOut"
    }, "-=1.2");
  }, [onFinished]);
  return (
    <div ref={loaderRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden">
      <div className="loader-content relative flex flex-col items-center">
        {}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5">
           <h2 className="text-[25vw] font-black uppercase text-white leading-none">NIKE</h2>
        </div>
        {}
        <div className="overflow-hidden mb-2">
          <span className="loader-text block text-zinc-500 font-bold uppercase tracking-[0.5em] text-[10px]">
            Innovation is Moving
          </span>
        </div>
        <div className="flex items-baseline gap-2">
          <h1 ref={counterRef} className="text-white text-8xl md:text-9xl font-black italic tracking-tighter">
            0
          </h1>
          <span className="text-white text-4xl font-black italic tracking-tighter">%</span>
        </div>
        <div className="w-48 h-[2px] bg-white/10 mt-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-white origin-left" id="progress-bar"></div>
        </div>
      </div>
      <style jsx>{`
        #progress-bar {
          animation: load 2s cubic-bezier(0.77, 0, 0.175, 1) forwards;
        }
        @keyframes load {
          0% { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
};
export default Loader;