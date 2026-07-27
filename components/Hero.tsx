"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { ArrowRight, FileText, Image as ImageIcon } from "lucide-react";
import { Button } from "./ui/button";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // Parallax setup for the right column collage
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax offsets (disabled if reduceMotion is true)
  const y1 = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 50]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -40]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 100]);

  // Subtle continuous float animations for desktop
  const floatAnim = {
    y: reduceMotion ? 0 : [0, -10, 0],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  };
  const floatAnimReverse = {
    y: reduceMotion ? 0 : [0, 10, 0],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut" as const,
    },
  };

  const mediaFiles = [
    {
      src: "/hero.jpg",
      type: "image",
      className: "col-span-2 row-span-2 md:col-span-8 md:row-span-5 rounded-2xl md:rounded-[2rem] z-20",
      parallaxY: y1,
      float: floatAnim,
    },
    {
      src: "/pasta.jpg",
      type: "image",
      className: "hidden md:block md:col-span-4 md:row-span-6 rounded-[2rem] z-10 -ml-8 mt-12",
      parallaxY: y2,
      float: floatAnimReverse,
    },
    {
      src: "/tortilla-camaron.jpg",
      type: "image",
      className: "col-span-1 row-span-1 md:col-span-5 md:row-span-4 rounded-xl md:rounded-[1.5rem] z-30 md:-mt-16 ml-auto w-full",
      parallaxY: y3,
      float: floatAnim,
    },
    {
      src: "/lugar.jpg",
      type: "image",
      className: "col-span-1 row-span-1 md:col-span-7 md:row-span-5 rounded-xl md:rounded-[2rem] z-10 md:-ml-12 md:-mt-8",
      parallaxY: y4,
      float: floatAnimReverse,
    },
  ];

  return (
    <section 
      id="inicio" 
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center pt-32 pb-20 px-4 md:px-8 lg:px-16 overflow-hidden bg-navy"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-full max-w-3xl aspect-square bg-gold/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full max-w-2xl aspect-square bg-navy-light/40 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-20 w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        
        {/* Left Column: Text */}
        <div className="flex flex-col items-start lg:pr-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 backdrop-blur-sm mb-8"
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold">
              Cocina del Mar · Cortes · Mixología Premium
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-cream leading-[1.05] mb-6"
          >
            Sabores que <br />
            <span className="italic text-gold">cautivan</span> el mar y la tierra
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="text-lg md:text-xl text-cream/80 max-w-lg mb-10 leading-relaxed"
          >
            Una experiencia familiar y elegante. Celebra los momentos que importan
            con la mejor pesca fresca y cortes premium en Villahermosa.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="https://wa.me/message/NS5JYNX7MI3SI1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button icon={<ArrowRight className="w-4 h-4 text-navy" />} className="w-full justify-center">
                Reservar por WhatsApp
              </Button>
            </a>
            <a
              href="https://drive.google.com/file/d/1RF6vQKQI-TET1kagpfwp04gp6fLcms5o/view?pli=1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="ghost" icon={<FileText className="w-4 h-4 text-cream" />} className="w-full justify-center">
                Ver Menú
              </Button>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Image Collage */}
        <div className="relative w-full h-[50vh] md:h-[70vh] lg:h-[80vh] flex items-center justify-center lg:justify-end">
          {/* Mobile Collage (Simplified: 3-grid) & Desktop Collage (12-grid) */}
          <div className="w-full h-full grid grid-cols-2 md:grid-cols-12 grid-rows-3 md:grid-rows-12 gap-3 md:gap-4 lg:gap-6 relative">
            {mediaFiles.map((media, i) => (
              <motion.div
                key={i}
                style={{ y: media.parallaxY }}
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 + (i * 0.15), ease: [0.23, 1, 0.32, 1] }}
                className={`relative overflow-hidden shadow-2xl bg-navy-light/50 border border-white/5 flex items-center justify-center group ${media.className}`}
              >
                {/* Fallback Icon */}
                <ImageIcon className="absolute w-8 h-8 text-cream/20 z-0" />
                
                {/* Media */}
                {media.type === "video" ? (
                  <motion.video
                    initial={false}
                    animate={media.float}
                    src={media.src}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-[1.5s] ease-out md:group-hover:scale-105 active:scale-95 md:active:scale-100"
                  />
                ) : (
                  <motion.img
                    initial={false}
                    animate={media.float}
                    src={media.src}
                    alt={`Hero ${i + 1}`}
                    className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-[1.5s] ease-out md:group-hover:scale-105 active:scale-95 md:active:scale-100"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.opacity = '0';
                    }}
                  />
                )}
                
                <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors duration-700 z-20 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Decorative SVG Section Divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-30">
        <svg 
          className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[80px]" 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
        >
          <path 
            d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V95.8C1132.19,118.92,1055.71,111.31,985.66,92.83Z" 
            className="fill-cream" 
          ></path>
        </svg>
      </div>
    </section>
  );
}
