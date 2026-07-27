// mixologia.tsx

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Sparkles, Image as ImageIcon } from "lucide-react";
import { BeamsBackground } from "./ui/beams-background";

export function Mixologia() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const largeImgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -30]);
  const smallImgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -80]);

  return (
    <section id="mixologia" ref={containerRef} className="py-24 md:py-40 px-4 text-cream overflow-hidden relative">
      {/* Animated Light Beams Background */}
      <BeamsBackground />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left Visual - Large */}
          <motion.div 
            style={{ y: largeImgY }}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-5 relative group"
          >
            {/* Ambient Gold Aura Glow */}
            <div className="absolute -inset-4 bg-gold/15 blur-2xl rounded-[3rem] -z-10 opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Frame Outer Shell */}
            <div className="relative p-2.5 rounded-[2.2rem] bg-gradient-to-b from-gold/30 via-white/10 to-gold/10 border border-gold/30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7),0_0_30px_rgba(212,175,55,0.15)]">
              {/* Corner Bracket Accents */}
              <div className="absolute -top-2 -left-2 w-6 h-6 border-t-2 border-l-2 border-gold/80 rounded-tl-sm pointer-events-none z-30" />
              <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-2 border-r-2 border-gold/80 rounded-br-sm pointer-events-none z-30" />

              <div className="w-full aspect-[3/4] rounded-[1.6rem] overflow-hidden bg-navy-light flex items-center justify-center relative">
                <ImageIcon className="absolute w-8 h-8 text-cream/20 z-0" />
                <img
                  src="/mixologia.jpg"
                  alt="Coctelería de autor"
                  className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-[2s] group-hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
                />
                
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-navy/20 z-20 pointer-events-none" />

                {/* Floating Glassmorphic Badge */}
                <div className="absolute bottom-5 left-5 z-30 px-4 py-2 rounded-full bg-navy/80 border border-gold/40 backdrop-blur-md flex items-center gap-2 text-gold shadow-xl">
                  <Sparkles className="w-4 h-4 text-gold" />
                  <span className="text-xs font-serif tracking-widest uppercase font-semibold">Mixología de Autor</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Text Content - Center/Right offset */}
          <motion.div 
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-4 md:col-start-7 pt-12 md:pt-0 relative z-20"
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 leading-[1.1]">
              El arte de la <br />
              <span className="italic text-gold">Mixología</span>
            </h2>
            <p className="text-cream/70 text-lg leading-relaxed mb-8">
              Cada coctel en Atunara cuenta una historia. Elaborados con destilados
              premium, infusiones artesanales y un toque creativo, nuestra barra es
              el preámbulo perfecto para tu comida o el cierre ideal de una velada.
            </p>
          </motion.div>

          {/* Right Visual - Small */}
          <motion.div 
            style={{ y: smallImgY }}
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="md:col-span-2 hidden md:block relative group"
          >
            {/* Ambient Gold Glow */}
            <div className="absolute -inset-3 bg-gold/20 blur-xl rounded-[2rem] -z-10 opacity-70 pointer-events-none" />

            <div className="relative p-2 rounded-[1.8rem] bg-gradient-to-tr from-gold/40 via-white/10 to-gold/20 border border-gold/40 translate-y-12 shadow-2xl">
              {/* Corner Accent */}
              <div className="absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-gold pointer-events-none z-30" />
              
              {/* Top Tag */}
              <div className="absolute -top-3 -right-2 z-30 px-2.5 py-0.5 rounded-full bg-gold text-navy font-bold text-[10px] uppercase tracking-widest shadow-lg">
                Signature
              </div>

              <div className="w-full aspect-square rounded-[1.2rem] overflow-hidden bg-navy flex items-center justify-center relative">
                <ImageIcon className="absolute w-6 h-6 text-cream/20 z-0" />
                <img
                  src="/coctel.jpg"
                  alt="Detalle coctel"
                  className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-[2s] group-hover:scale-110"
                  onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent z-20 pointer-events-none" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
