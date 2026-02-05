import React, { useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DeveloperSection = () => {
  const container = useRef();
  const nameRef = useRef();
  const parallaxBg = useRef();

  const socials = [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/in/obaid-ur-rehman-38b45230a/', handle: '/obaid-ur-rehman' },
    { name: 'GitHub', href: 'https://github.com/obaidurrehman72007', handle: '@obaid-rehman' },
    { name: 'Website', href: 'https://obze-dev.vercel.app', handle: '@obaid_dev' },
    { name: 'Instagram', href: 'https://www.instagram.com/___obze/', handle: '@obaid.ui' },
  ];

  useGSAP(() => {

    gsap.to(".parallax-bg", {
      scrollTrigger: {
        trigger: container.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      },
      y: -150,
      ease: "none"
    });


    gsap.from(".char", {
      scrollTrigger: {
        trigger: container.current,
        start: "top 80%",
      },
      y: 150,
      rotate: 10,
      opacity: 0,
      stagger: 0.03,
      duration: 1.5,
      ease: "expo.out"
    });

    gsap.to(".floating-shape", {
      y: -50,
      rotate: 15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, { scope: container });

  const splitName = (name) => {
    return name.split("").map((char, i) => (
      <span key={i} className="char inline-block will-change-transform">
        {char === " " ? "\u00A0" : char}
      </span>
    ));
  };

  return (
    <footer ref={container} className="relative w-full pt-60 pb-12 px-6 lg:px-20 bg-transparent overflow-hidden">
      

      <div className="parallax-bg absolute top-0 left-0 w-full h-full flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <h2 className="text-[35vw] font-black text-white/[0.02] leading-none uppercase tracking-tighter">
          Obaid
        </h2>
      </div>

      <div className="floating-shape absolute top-40 right-[15%] w-32 h-[1px] bg-white/20 rotate-[35deg] blur-[1px]" />
      <div className="floating-shape absolute bottom-60 left-[10%] w-20 h-20 border border-white/5 rounded-full" />
      
  
      <div className="  mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-20">
          
          
          <div className="flex-1">
            <div className="overflow-hidden mb-8">
              <span className="inline-block text-white/40 font-bold uppercase tracking-[0.6em] text-[10px] border-l-2 border-white/40 pl-4">
                Lead Creative Developer
              </span>
            </div>
            
            <h2 ref={nameRef} className="text-white text-7xl md:text-9xl lg:text-[12vw] font-black uppercase tracking-tighter leading-[0.8] mb-4">
              {splitName("Obaid Ur Rehman")}
            </h2>
          </div>

       
          <div className="flex flex-col gap-10 min-w-[320px]">
            <p className="text-white/30 font-bold uppercase tracking-[0.4em] text-[10px]">
              Available for Commissions
            </p>
            <div className="flex flex-col space-y-2">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col py-6 border-b border-white/10 overflow-hidden"
                >
                  {/* Hover Background Slide */}
                  <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-expo" />
                  
                  <div className="relative z-10 flex justify-between items-center transition-colors duration-500 group-hover:text-black group-hover:px-4">
                    <div className="flex flex-col">
                      <span className="font-black uppercase tracking-widest text-sm group-hover:italic transition-all">
                        {social.name}
                      </span>
                      <span className="text-[10px] font-medium opacity-40 group-hover:opacity-100">
                        {social.handle}
                      </span>
                    </div>
                    <span className="text-2xl opacity-0 -translate-x-5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Meta Details */}
        <div className="mt-48 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]" />
              <span className="text-white/60 font-bold uppercase tracking-widest text-[9px]">
                Global Remote — Active Now
              </span>
            </div>
            <p className="text-white/20 text-[9px] font-medium max-w-xs uppercase tracking-wider">
              Specializing in high-performance digital experiences for the next generation of web.
            </p>
          </div>
          
          <div className="text-right">
            <p className="text-white/20 text-[9px] font-bold uppercase tracking-[0.4em] mb-2">
              Built with Passion in 2026
            </p>
            <div className="flex gap-4 justify-end opacity-20 hover:opacity-100 transition-opacity">
               <span className="text-white text-[10px] font-black">React</span>
               <span className="text-white text-[10px] font-black">GSAP</span>
               <span className="text-white text-[10px] font-black">TW</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .ease-expo {
          transition-timing-function: cubic-bezier(0.19, 1, 0.22, 1);
        }
      `}</style>
    </footer>
  );
};

export default DeveloperSection;