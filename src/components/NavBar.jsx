import React, { useState, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import Logo from '/ShoeImages/Logo.png';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef();
  const overlayRef = useRef();
  const linksRef = useRef([]);
  const navLinks = [
    { name: 'New Release', href: '#' },
    { name: 'Men', href: '#' },
    { name: 'Women', href: '#' },
    { name: 'Kid', href: '#' },
    { name: 'Shop All', href: '#' },
  ];
  useGSAP(() => {
    if (isOpen) {
      gsap.to(overlayRef.current, {
        clipPath: 'circle(150% at 100% 0%)',
        duration: 1,
        ease: 'power4.inOut',
      });
      gsap.fromTo(
        linksRef.current,
        { y: 100, opacity: 0, rotate: 5 },
        { 
          y: 0, 
          opacity: 1, 
          rotate: 0, 
          stagger: 0.1, 
          duration: 0.8, 
          delay: 0.3, 
          ease: 'expo.out' 
        }
      );
    } else {
      gsap.to(overlayRef.current, {
        clipPath: 'circle(0% at 100% 0%)',
        duration: 0.8,
        ease: 'power4.inOut',
      });
    }
  }, [isOpen]);
  return (
    <nav className="fixed top-0 w-full z-[100] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center relative z-[110]">
        {}
        <div className="flex-1">
          <a href="#" className="block w-12">
            <img src={Logo} alt="Nike" className="w-full brightness-0 invert object-contain" />
          </a>
        </div>
        {}
        <div className="hidden md:flex space-x-10 items-center">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-white font-bold text-sm uppercase tracking-widest hover:opacity-50 transition-all">
              {link.name}
            </a>
          ))}
        </div>
        {}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-12 h-12 flex flex-col items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20"
          >
            <div className="w-6 h-4 flex flex-col justify-between items-end">
              <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'w-6 rotate-45 translate-y-2' : 'w-6'}`} />
              <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-4'}`} />
              <span className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'w-6 -rotate-45 -translate-y-2' : 'w-2'}`} />
            </div>
          </button>
        </div>
      </div>
      {}
      <div 
        ref={overlayRef}
        style={{ clipPath: 'circle(0% at 100% 0%)' }}
        className="fixed inset-0 w-full h-screen bg-black z-[105] flex items-center justify-center md:hidden"
      >
        {}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
          <span className="text-[40vw] font-black text-white/[0.03] leading-none select-none">NIKE</span>
        </div>
        <div className="relative z-10 flex flex-col items-start px-10 w-full">
          <p className="text-zinc-500 text-xs font-bold tracking-[0.3em] uppercase mb-8">Navigation</p>
          <div className="flex flex-col space-y-4">
            {navLinks.map((link, index) => (
              <div key={link.name} className="overflow-hidden">
                <a
                  ref={(el) => (linksRef.current[index] = el)}
                  href={link.href}
                  className="block text-white font-black text-5xl uppercase tracking-tighter hover:italic transition-all active:text-zinc-400"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </div>
            ))}
          </div>
          <div className="mt-16 w-full h-[1px] bg-white/10" />
          <div className="mt-8 flex gap-8">
             <span className="text-white text-xs font-bold uppercase tracking-widest opacity-50">Instagram</span>
             <span className="text-white text-xs font-bold uppercase tracking-widest opacity-50">Twitter</span>
          </div>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;