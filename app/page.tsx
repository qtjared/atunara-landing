import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Nosotros } from "@/components/Nosotros";
import { MenuSabores } from "@/components/MenuSabores";
import { Mixologia } from "@/components/Mixologia";
import { HorariosUbicacion } from "@/components/HorariosUbicacion";
import { Testimonios } from "@/components/Testimonios";
import { Contacto } from "@/components/Contacto";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-navy min-h-screen">
      <Navbar />
      <Hero />
      <Nosotros />
      <MenuSabores />
      <Mixologia />
      <HorariosUbicacion />
      <Testimonios />
      <Contacto />
      <Footer />
    </main>
  );
}
