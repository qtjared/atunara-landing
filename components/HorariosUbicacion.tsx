"use client";

import { motion } from "motion/react";
import { MapPin, Clock } from "lucide-react";

export function HorariosUbicacion() {
  const schedule = [
    { days: "Lunes", hours: "Cerrado" },
    { days: "Martes a Jueves", hours: "1:00 pm – 9:00 pm" },
    { days: "Viernes y Sábado", hours: "1:00 pm – 2:00 am" },
    { days: "Domingo", hours: "1:00 pm – 7:00 pm" },
  ];

  return (
    <section id="ubicacion" className="py-24 md:py-40 px-4 bg-cream text-navy">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Text & Data */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-12">
              Horarios y <span className="italic text-gold-muted">Ubicación</span>
            </h2>

            <div className="space-y-12">
              {/* Location */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="w-6 h-6 text-gold-muted" />
                  <h3 className="font-serif text-2xl">Dónde estamos</h3>
                </div>
                <p className="text-navy-light/80 text-lg ml-9">
                  Plaza City Center<br />
                  Villahermosa, Tabasco
                </p>
              </div>

              {/* Schedule */}
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6 text-gold-muted" />
                  <h3 className="font-serif text-2xl">Horarios de servicio</h3>
                </div>
                
                <div className="ml-9 border-t border-navy/10">
                  {schedule.map((item, i) => (
                    <div 
                      key={i} 
                      className="flex justify-between py-4 border-b border-navy/10"
                    >
                      <span className="font-medium text-navy-light">{item.days}</span>
                      <span className="text-navy-light/70">{item.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map/Image visual */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="p-2 rounded-[2rem] bg-navy/5 border border-navy/10 h-full min-h-[400px]">
              <div className="w-full h-full rounded-[1.5rem] overflow-hidden bg-navy-light relative flex items-center justify-center">
                <iframe
                  title="Ubicación Atunara Plaza City Center"
                  src="https://maps.google.com/maps?q=Atunara,+Villahermosa,+Tabasco&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  className="absolute inset-0 w-full h-full border-0 grayscale opacity-90 contrast-125"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                
                {/* Pointer events none overly to preserve the aesthetic tint without blocking map interaction */}
                <div className="absolute inset-0 bg-navy/10 pointer-events-none mix-blend-multiply" />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
