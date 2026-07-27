"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

export function Contacto() {
  return (
    <section className="py-24 md:py-40 px-4 bg-cream text-navy overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          className="p-12 md:p-24 rounded-[3rem] bg-navy text-cream relative overflow-hidden"
        >
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg aspect-square bg-gold/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative z-10">
            <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-[1.1]">
              Reserva tu <span className="italic text-gold">mesa</span>
            </h2>
            <p className="text-cream/80 text-lg max-w-xl mx-auto mb-12">
              Haz que tu próxima celebración sea inolvidable. Contáctanos por WhatsApp
              para asegurar tu lugar en Atunara.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="https://wa.me/message/NS5JYNX7MI3SI1"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button icon={<ArrowRight className="w-4 h-4 text-navy" />}>
                  Reservar por WhatsApp
                </Button>
              </a>
              <a
                href="https://www.instagram.com/atunara.mx/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-cream/70 hover:text-cream transition-colors font-medium"
              >
                <img src="https://cdn.simpleicons.org/instagram/FDFBF7" alt="Instagram" className="w-5 h-5 opacity-70 hover:opacity-100 transition-opacity" />
                <span>@atunara.mx</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
