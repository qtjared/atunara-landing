"use client";

import { motion } from "motion/react";
import { Star } from "lucide-react";

export function Testimonios() {
  const testimonials = [
    {
      name: "Carlos M.",
      quote: "Una experiencia culinaria de otro nivel. Los cortes son excepcionales y el ambiente es perfecto para cenas en familia.",
    },
    {
      name: "Elena R.",
      quote: "Definitivamente el mejor lugar de mariscos en Villahermosa. El aguachile y la mixología te dejan sin palabras.",
    },
    {
      name: "Alejandro T.",
      quote: "Elegante pero sin sentirse rígido. El servicio fue impecable y cada platillo que pedimos estaba exquisito.",
    },
  ];

  return (
    <section className="py-24 md:py-40 px-4 bg-navy text-cream">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-6 block">
            Testimonios
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6">
            Lo que dicen <span className="italic text-gold">nuestros clientes</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10 h-full flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-5 h-5 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-cream/90 text-lg leading-relaxed mb-8">
                    "{t.quote}"
                  </p>
                </div>
                <div className="font-serif text-gold text-xl">
                  {t.name}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
