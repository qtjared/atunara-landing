export function Footer() {
  return (
    <footer className="bg-[#051020] text-cream py-16 px-4 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <a href="#" className="font-serif text-2xl tracking-widest uppercase block mb-4">
            Atunara
          </a>
          <p className="text-cream/60 text-sm leading-relaxed">
            Cocina del mar, cortes premium y mixología en Villahermosa, Tabasco.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-semibold mb-6 text-gold">Navegación</h4>
          <ul className="space-y-4">
            <li><a href="#inicio" className="text-cream/70 hover:text-cream text-sm transition-colors">Inicio</a></li>
            <li><a href="#nosotros" className="text-cream/70 hover:text-cream text-sm transition-colors">Nosotros</a></li>
            <li><a href="#menu" className="text-cream/70 hover:text-cream text-sm transition-colors">Menú</a></li>
            <li><a href="#mixologia" className="text-cream/70 hover:text-cream text-sm transition-colors">Mixología</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-6 text-gold">Contacto</h4>
          <ul className="space-y-4">
            <li>
              <a 
                href="https://wa.me/message/NS5JYNX7MI3SI1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-cream text-sm transition-colors"
              >
                Reservas por WhatsApp
              </a>
            </li>
            <li>
              <a 
                href="https://www.instagram.com/atunara.mx/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-cream text-sm flex items-center gap-2 transition-colors"
              >
                <img src="https://cdn.simpleicons.org/instagram/FDFBF7" alt="Instagram" className="w-4 h-4 opacity-70" /> @atunara.mx
              </a>
            </li>
          </ul>
        </div>

        {/* Hours Summary */}
        <div>
          <h4 className="font-semibold mb-6 text-gold">Horarios</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li className="flex justify-between"><span>Mar - Jue</span><span>1PM - 9PM</span></li>
            <li className="flex justify-between"><span>Vie - Sáb</span><span>1PM - 2AM</span></li>
            <li className="flex justify-between"><span>Domingo</span><span>1PM - 7PM</span></li>
            <li className="flex justify-between mt-2 pt-2 border-t border-white/10"><span>Lunes</span><span>Cerrado</span></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-cream/40 text-xs">
          &copy; {new Date().getFullYear()} Atunara. Todos los derechos reservados.
        </p>
        <p className="text-cream/40 text-xs">
          Plaza City Center, Villahermosa, Tabasco.
        </p>
      </div>
    </footer>
  );
}
