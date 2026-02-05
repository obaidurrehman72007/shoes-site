import React, { useState, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
const Hero = ({ shoeData, onNextShoe, onPrevShoe }) => {
  const [selectedSize, setSelectedSize] = useState("10");
  const container = useRef();
  const shoeRef = useRef();
  const nameRef = useRef();
  const descRef = useRef();
  const leftInfoRef = useRef();
  const bgTextRef = useRef();
  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: { ease: "expo.out" }
    });
    const words = shoeData.name.split(" ");
    nameRef.current.innerHTML = words
      .map(word => `<span class="inline-block opacity-0 filter blur-md translate-y-8">${word}&nbsp;</span>`)
      .join("");
    tl.fromTo(bgTextRef.current, 
      { scale: 0.8, opacity: 0 }, 
      { scale: 1, opacity: window.innerWidth < 1024 ? 0.1 : 0.8, duration: 1.5 }, 
      0
    )
    .fromTo(shoeRef.current, 
      { scale: 0.5, rotation: -45, x: 100, opacity: 0 }, 
      { scale: 1, rotation: -12, x: 0, opacity: 1, duration: 1.4 }, 
      0.2
    )
    .to(nameRef.current.querySelectorAll("span"), {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      stagger: 0.05,
      duration: 1,
    }, 0.4)
    .fromTo(leftInfoRef.current.children, 
      { x: -40, opacity: 0 },
      { x: 0, opacity: 1, stagger: 0.1, duration: 1 },
      0.5
    )
    .fromTo(descRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2 },
      0.6
    );
    gsap.to(shoeRef.current, {
      y: 20,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
    const handleMouseMove = (e) => {
      if (window.innerWidth < 1024) return;
      const xPos = (e.clientX / window.innerWidth - 0.5);
      const yPos = (e.clientY / window.innerHeight - 0.5);
      gsap.to(bgTextRef.current, { x: xPos * 80, y: yPos * 80, duration: 1.5, ease: "power2.out" });
      gsap.to(shoeRef.current, { x: -xPos * 50, y: -yPos * 50, duration: 2, ease: "power2.out" });
      gsap.to(descRef.current, { x: xPos * 30, y: yPos * 30, duration: 1.5, ease: "power2.out" });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, { scope: container, dependencies: [shoeData] });
  return (
    <section ref={container} className="relative min-h-screen w-full flex flex-col overflow-hidden bg-transparent">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <h1 ref={bgTextRef} className="text-[35vw] lg:text-[25vw] font-black text-white leading-none tracking-[-2.2vw] select-none will-change-transform">
          NIKE
        </h1>
      </div>
      <div className="relative z-10 w-full max-w-[1440px] xl:max-w-full mx-auto px-6 flex-1 flex flex-col lg:block pt-24 lg:pt-0">
        <div ref={leftInfoRef} className="lg:absolute lg:top-1/2 lg:-translate-y-1/2 lg:left-10 z-30 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 lg:space-y-12 pointer-events-none">
          <div className="pointer-events-auto">
            <h2 ref={nameRef} className="text-4xl md:text-6xl lg:text-8xl font-black uppercase leading-[0.9] tracking-tighter text-white max-w-[90vw] lg:max-w-[45vw]">
              {shoeData.name}
            </h2>
            <div className="flex gap-10 justify-center lg:justify-start mt-6">
              <div className="flex flex-col text-white">
                <span className="text-[10px] font-bold uppercase opacity-40 tracking-[0.2em]">Release</span>
                <span className="text-xl font-bold">{shoeData.releaseDate}</span>
              </div>
              <div className="flex flex-col text-white">
                <span className="text-[10px] font-bold uppercase opacity-40 tracking-[0.2em]">Price</span>
                <span className="text-xl font-bold">{shoeData.prize}</span>
              </div>
            </div>
          </div>
          <div className="order-4 lg:order-none pointer-events-auto pt-4 lg:pt-0">
            <h3 className="text-[10px] font-bold uppercase text-white opacity-40 tracking-[0.2em] mb-4">Select Size</h3>
            <div className="flex flex-wrap lg:grid lg:grid-cols-5 gap-2.5 justify-center lg:justify-start max-w-[350px]">
              {shoeData.sizesAvaliable.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{ color: isSelected ? shoeData.accentColorCode : 'white' }}
                    className={`border-2 h-11 w-14 flex items-center justify-center text-xs font-black transition-all duration-500 ${
                      isSelected ? 'bg-white border-white scale-110 shadow-[0_20px_40px_rgba(0,0,0,0.3)]' : 'bg-transparent border-white/10 hover:border-white/40'
                    }`}
                  >
                    {size.replace("US ", "")}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
        <div className="relative flex justify-center items-center py-10 lg:py-0 lg:absolute lg:inset-0 z-20 pointer-events-none">
          <img
            ref={shoeRef}
            src={shoeData.imageUrl}
            alt={shoeData.name}
            className="w-[90vw] max-w-[380px] md:max-w-[550px] lg:max-w-[900px] drop-shadow-[0_60px_100px_rgba(0,0,0,0.6)] will-change-transform pointer-events-auto"
          />
        </div>
        <div ref={descRef} className="lg:absolute lg:right-12 lg:bottom-20 z-30 flex flex-col items-center lg:items-end text-center lg:text-right px-4 mb-12 lg:mb-0">
          <p className="text-white text-sm lg:text-lg max-w-[300px] lg:max-w-sm italic font-medium opacity-70 leading-relaxed tracking-wide">
            "{shoeData.description}"
          </p>
          <div className="mt-6 h-[1px] w-20 bg-white opacity-20" />
        </div>
      </div>
      <div className="fixed bottom-8 right-8 lg:absolute lg:right-12 lg:top-1/2 lg:-translate-y-1/2 z-50 flex lg:flex-col gap-5">
        <button 
          onClick={onPrevShoe}
          className="w-14 h-14 lg:w-20 lg:h-20 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-700 backdrop-blur-xl group active:scale-90"
        >
          <span className="text-2xl transition-transform duration-500 group-hover:-translate-y-1">↑</span>
        </button>
        <button 
          onClick={onNextShoe}
          className="w-14 h-14 lg:w-20 lg:h-20 border border-white/10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-700 backdrop-blur-xl group active:scale-90"
        >
          <span className="text-2xl transition-transform duration-500 group-hover:translate-y-1">↓</span>
        </button>
      </div>
    </section>
  );
};
export default Hero;