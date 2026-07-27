"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#inicio", label: "Inicio" },
    { href: "#nosotros", label: "Nosotros" },
    { href: "#menu", label: "Menú" },
    { href: "#mixologia", label: "Mixología" },
    { href: "#ubicacion", label: "Ubicación" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={cn(
          "fixed top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-500",
          scrolled ? "w-[90%] md:w-auto" : "w-[90%] md:w-auto"
        )}
      >
        <div className="flex items-center justify-between gap-8 px-6 py-3 rounded-full bg-navy/80 backdrop-blur-3xl border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
          <a href="#" className="font-serif text-xl tracking-widest text-cream uppercase">
            Atunara
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-cream/70 hover:text-cream transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/message/NS5JYNX7MI3SI1"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full bg-gold text-navy text-sm font-medium transition-transform active:scale-[0.97] hover:bg-gold-light"
            >
              Reservar
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-cream p-1 active:scale-95 transition-transform"
            onClick={() => setIsOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-navy/95 backdrop-blur-3xl flex flex-col justify-center items-center"
          >
            <button
              className="absolute top-8 right-8 text-cream p-2 active:scale-95 transition-transform"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>

            <div className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  className="font-serif text-3xl text-cream"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: links.length * 0.1, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                href="https://wa.me/message/NS5JYNX7MI3SI1"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 px-8 py-4 rounded-full bg-gold text-navy font-medium text-lg active:scale-95 transition-transform"
              >
                Reservar Mesa
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
