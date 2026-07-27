"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Fish, Flame, GlassWater, Image as ImageIcon } from "lucide-react";
import { useRef } from "react";

export function Nosotros() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  
  // Subtle parallax for the small overlapping image
  const smallImgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -60]);

  const pillars = [
    {
      icon: <Fish className="w-6 h-6 text-gold" />,
      title: "Cocina del mar",
      desc: "Pesca fresca y sabores auténticos preparados con maestría.",
    },
    {
      icon: <Flame className="w-6 h-6 text-gold" />,
      title: "Cortes premium",
      desc: "Selección de los mejores cortes para paladares exigentes.",
    },
    {
      icon: <GlassWater className="w-6 h-6 text-gold" />,
      title: "Mixología",
      desc: "Coctelería de autor diseñada para elevar cada instante.",
    },
  ];

  return (
    <section id="nosotros" ref={containerRef} className="py-24 md:py-40 px-4 bg-cream text-navy overflow-hidden relative">
      {/* Decorative Blob */}
      <div className="absolute top-0 left-0 w-full max-w-2xl aspect-square bg-gold/5 blur-[120px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-[1.1]">
              Una experiencia familiar,<br />
              <span className="italic text-gold-muted">un sabor excepcional</span>
            </h2>
            <p className="text-lg text-navy-light/80 leading-relaxed mb-12 max-w-[65ch]">
              En Atunara creemos que las grandes celebraciones y las reuniones
              familiares merecen un escenario a la altura. Nacimos con la pasión
              de ofrecer los frutos del mar más frescos, combinados con cortes
              premium y una barra de mixología que sorprende. Un ambiente cálido,
              elegante y acogedor en el corazón de Villahermosa.
            </p>

            <div className="flex flex-col gap-8">
              {pillars.map((pillar, idx) => (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.23, 1, 0.32, 1] }}
                  className="flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-xl mb-1">{pillar.title}</h3>
                    <p className="text-navy-light/70">{pillar.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image Duo Composition */}
          <div className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[3/4] min-h-[420px] md:min-h-[520px] lg:min-h-[580px] flex items-center justify-center">
            {/* Primary Large Image */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
              className="absolute right-0 top-0 w-full h-full p-2 rounded-[2rem] bg-navy/5 border border-navy/10 z-10 shadow-2xl"
            >
              <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden bg-navy-light flex items-center justify-center group">
                <ImageIcon className="absolute w-8 h-8 text-cream/20 z-0" />
                <video
                  src="/video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[2s] group-hover:scale-105 z-10"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent z-20 pointer-events-none" />
              </div>
            </motion.div>
            
            {/* Secondary Small Image (Overlapping + Parallax) */}
            <motion.div
              style={{ y: smallImgY }}
              initial={{ opacity: 0, scale: 0.8, x: -20 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="absolute -left-[5%] md:-left-[8%] bottom-[5%] md:bottom-[8%] w-[45%] md:w-[40%] aspect-[3/4] p-1.5 rounded-[1.5rem] bg-white border border-navy/10 z-20 shadow-[0_20px_40px_-15px_rgba(11,31,58,0.3)]"
            >
              <div className="relative w-full h-full rounded-[1rem] overflow-hidden bg-cream-light flex items-center justify-center group">
                <ImageIcon className="absolute w-6 h-6 text-navy/20 z-0" />
                <img
                  src="/cangrejo.jpg"
                  alt="Detalle culinario"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[2s] group-hover:scale-110 z-10"
                  onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
                />
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
