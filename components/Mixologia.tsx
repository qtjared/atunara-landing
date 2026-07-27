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
            <div className="relative p-1 md:p-1.5 rounded-[1.6rem] bg-gold/20 border border-gold/30 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.6)]">
              <div className="w-full aspect-[3/4] rounded-[1.3rem] overflow-hidden bg-navy-light flex items-center justify-center relative">
                <ImageIcon className="absolute w-8 h-8 text-cream/20 z-0" />
                <img
                  src="/mixologia.jpg"
                  alt="Coctelería de autor"
                  className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-[2s] group-hover:scale-105"
                  onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
                />
                
                {/* Subtle Tint Overlay */}
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-700 z-20 pointer-events-none" />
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

            <div className="relative p-1 rounded-[1.3rem] bg-gold/25 border border-gold/40 translate-y-12 shadow-xl">
              <div className="w-full aspect-square rounded-[1.1rem] overflow-hidden bg-navy flex items-center justify-center relative">
                <ImageIcon className="absolute w-6 h-6 text-cream/20 z-0" />
                <img
                  src="/coctel.jpg"
                  alt="Detalle coctel"
                  className="absolute inset-0 w-full h-full object-cover z-10 transition-transform duration-[2s] group-hover:scale-110"
                  onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
                />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors duration-700 z-20 pointer-events-none" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
