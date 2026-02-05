import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);
const About = () => {
  const container = useRef();
  const leftBox = useRef();
  const rightBox = useRef();
  const centerText = useRef();
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
        end: "top 20%",
        scrub: 1,
      }
    });
    tl.from([leftBox.current, rightBox.current], {
      y: 100,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power4.out"
    });
    gsap.to(".parallax-text", {
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      },
      y: -100,
      ease: "none"
    });
    gsap.from(".about-img", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 70%",
      },
      scale: 1.5,
      filter: "blur(10px)",
      duration: 1.5,
      ease: "expo.out"
    });
  }, { scope: container });
  return (
    <section ref={container} className="relative min-h-screen w-full  py-24 px-6 lg:px-20 overflow-hidden">
      {}
      <div className="absolute top-10 left-10 opacity-5 pointer-events-none">
        <h2 className="text-[15vw] font-black uppercase leading-none tracking-tighter text-white">
          Legacy
        </h2>
      </div>
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {}
        <div ref={leftBox} className="lg:col-span-7 relative group overflow-hidden rounded-3xl bg-zinc-900 h-[500px] lg:h-[700px]">
          <img 
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&q=80&w=2070" 
            alt="Shoe Craft" 
            className="about-img absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-10 flex flex-col justify-end">
            <span className="text-zinc-400 font-bold uppercase tracking-widest text-xs mb-4">The Philosophy</span>
            <h3 className="text-white text-4xl lg:text-6xl font-black uppercase tracking-tighter leading-none">
              Engineering <br /> <span className="text-zinc-500">Fast</span>
            </h3>
          </div>
        </div>
        {}
        <div ref={rightBox} className="lg:col-span-5 flex flex-col gap-6">
          {}
          <div className="bg-zinc-900 rounded-3xl p-10 flex-1 flex flex-col justify-center border border-white/5">
            <p className="text-white/80 text-lg lg:text-xl font-medium leading-relaxed italic">
              "We don't just make shoes. We create the armor for the modern athlete, blending high-performance physics with street-ready aesthetics."
            </p>
          </div>
          {}
          <div className="h-[300px] rounded-3xl overflow-hidden relative group">
             <img 
              src="https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=1964" 
              alt="Detail" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute top-6 right-6">
               <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black font-black rotate-45">
                 →
               </div>
            </div>
          </div>
        </div>
      </div>
      {}
      <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-10">
        {[
          { label: "Durability", val: "99%" },
          { label: "Carbon Footprint", val: "-40%" },
          { label: "Lightweight", val: "180g" },
          { label: "Technology", val: "Air Max+" }
        ].map((stat, i) => (
          <div key={i} className="text-center lg:text-left">
            <h4 className="text-white text-4xl font-black">{stat.val}</h4>
            <p className="text-zinc-500 uppercase text-[10px] font-bold tracking-widest mt-2">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default About;