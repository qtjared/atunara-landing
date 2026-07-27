"use client";

import { motion } from "motion/react";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { Button } from "./ui/button";

export function MenuSabores() {
  const cards = [
    {
      title: "Cocina del Mar",
      desc: "Mariscos, pescados frescos y ceviches preparados con recetas exclusivas.",
      image: "/ostiones.jpg",
    },
    {
      title: "Cortes Premium",
      desc: "La mejor selección de carnes asadas a la perfección para los amantes del buen corte.",
      image: "/patillos.jpg",
    },
    {
      title: "Mixología",
      desc: "Cocteles de autor vibrantes y sofisticados para acompañar tus platillos.",
      image: "/mixologia.jpg",
    },
  ];

  return (
    <section 
      id="menu" 
      className="relative py-32 md:py-48 px-4 bg-navy text-cream -mt-12"
      style={{ clipPath: "polygon(0 0, 100% 4vw, 100% 100%, 0 100%)" }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-24 mt-8">
          <motion.h2 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6"
          >
            Sabores que <span className="italic text-gold">cautivan</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-cream/70 text-lg max-w-2xl mx-auto"
          >
            Descubre una propuesta gastronómica donde el mar y la tierra se encuentran
            con el equilibrio perfecto.
          </motion.p>
        </div>

        {/* 3 Column Grid with z-index hierarchy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 px-4 md:px-0">
          {cards.map((card, i) => {
            const isCenter = i === 1;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: [0.23, 1, 0.32, 1] }}
                className={`group relative z-${isCenter ? '20 md:-mt-8 md:mb-8' : '10'} flex flex-col h-full`}
              >
                {/* Outer Shell for Double-Bezel */}
                <div className={`flex-1 p-2 rounded-[2rem] bg-white/5 border border-white/10 transition-transform duration-700 ease-out group-hover:-translate-y-2 ${isCenter ? 'shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)]' : 'shadow-2xl'}`}>
                  <div className="relative h-full rounded-[1.5rem] overflow-hidden bg-navy-dark aspect-[4/5] flex items-center justify-center">
                    
                    <ImageIcon className="absolute w-8 h-8 text-cream/10 z-0" />
                    
                    <img
                      src={card.image}
                      alt={card.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110 z-10"
                      onError={(e) => { (e.target as HTMLImageElement).style.opacity = '0'; }}
                    />
                    
                    {/* Tint overlay */}
                    <div className="absolute inset-0 bg-navy/40 group-hover:bg-navy/10 transition-colors duration-700 z-20 pointer-events-none" />
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col justify-end bg-gradient-to-t from-navy via-navy/50 to-transparent z-30">
                      <h3 className="font-serif text-3xl text-gold mb-3">{card.title}</h3>
                      <p className="text-cream/90 leading-relaxed text-sm">{card.desc}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a
              href="https://drive.google.com/file/d/1RF6vQKQI-TET1kagpfwp04gp6fLcms5o/view?pli=1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" icon={<ArrowRight className="w-4 h-4 text-cream" />}>
                Ver Menú Completo
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
