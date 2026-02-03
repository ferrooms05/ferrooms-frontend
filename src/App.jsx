import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, Mail, Twitter, Youtube, MessageSquare } from "lucide-react";

/*
  Ferrooms - Frontend (App.jsx) - Final monolithic version
  ---------------------------------------------------------
  - Reemplaza frontend/src/App.jsx con este archivo.
  - Requiere: framer-motion, lucide-react
    npm install framer-motion lucide-react
  - Tailwind debe estar configurado (colors: primary, secondary)

  Características añadidas en esta versión final:
  - Título "Ferrooms" con neón animado (hero + navbar)
  - Preparado para reemplazar el texto por un logo PNG (ver comentarios)
  - Planes con tarjetas neón, descripción sugerida ("ideal para X jugadores")
  - Responsive (navbar hamburguesa / mobile menu)
  - Footer con redes sociales (Discord placeholder, Twitter, YouTube, Email)
*/

const PLANS = [
  { id: 1, name: "Piedra", ram: 1, storage: "SSD", price: 60 },
  { id: 2, name: "Carbón", ram: 2, storage: "SSD", price: 100 },
  { id: 3, name: "Hierro", ram: 3, storage: "SSD", price: 160 },
  { id: 4, name: "Oro", ram: 4, storage: "SSD", price: 220 },
  { id: 5, name: "LápizLázuli", ram: 5, storage: "SSD", price: 280 },
  { id: 6, name: "Red Stone", ram: 6, storage: "SSD", price: 340 },
  { id: 7, name: "Diamante", ram: 8, storage: "SSD", price: 460 },
  { id: 8, name: "Esmeralda", ram: 12, storage: "SSD", price: 700 },
  { id: 9, name: "Amatista", ram: 16, storage: "SSD", price: 940 },
  { id: 10, name: "Tocino", ram: 32, storage: "SSD", price: 1880 },
];

function estimatePlayers(ramGb) {
  // Simple heuristic: 1 GB -> ~2 players, scale up
  if (ramGb <= 1) return "Ideal para 1-2 jugadores";
  if (ramGb <= 2) return "Ideal para 2-4 jugadores";
  if (ramGb <= 4) return "Ideal para 4-8 jugadores";
  if (ramGb <= 8) return "Ideal para 8-16 jugadores";
  if (ramGb <= 16) return "Ideal para 16-40 jugadores";
  return "Ideal para comunidades grandes";
}

function Navbar({ onOpenLogin }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed w-full z-40 backdrop-blur-sm">
      <nav className="max-w-6xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Logo area - si más adelante quieres un PNG, reemplaza el <div> por:
              <img src="/ferrooms-logo.png" alt="Ferrooms" className="w-10 h-10" /> */}
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/80 to-primary/40 shadow-neon flex items-center justify-center">
            <span className="font-bold text-lg">FR</span>
          </div>

          {/* Nombre con neón - también preparado para imagen en futuro */}
          <div className="hidden md:block">
            <div className="text-xl font-extrabold leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a06bff] via-[#7e22ce] to-[#5eead4] animate-gradient-neon">Ferrooms</span>
            </div>
            <div className="text-sm text-gray-300 -mt-1">Hosting & Renta de Servidores</div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <a href="#games" className="text-gray-300 hover:text-white transition">Juegos</a>
          <a href="#plans" className="text-gray-300 hover:text-white transition">Planes</a>
          <a href="#support" className="text-gray-300 hover:text-white transition">Soporte</a>
          <button onClick={onOpenLogin} className="px-4 py-2 rounded-md bg-primary/95 hover:brightness-105 transition">Ingresar</button>
        </div>

        <button className="md:hidden p-2 rounded-md bg-white/5" onClick={() => setOpen(v => !v)} aria-label="menu">
          <Menu size={18} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0 }}
        animate={{ height: open ? "auto" : 0 }}
        className="md:hidden bg-secondary/80 overflow-hidden">
        <div className="px-6 py-4 flex flex-col gap-3">
          <a href="#games" className="text-gray-300">Juegos</a>
          <a href="#plans" className="text-gray-300">Planes</a>
          <a href="#support" className="text-gray-300">Soporte</a>
          <button onClick={onOpenLogin} className="px-4 py-2 rounded-md bg-primary/95">Ingresar</button>
        </div>
      </motion.div>
    </header>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex items-center" id="home" style={{ background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.08), rgba(10,8,15,1) 50%)' }}>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
            {/* TITULO PRINCIPAL - efecto neón + degradado animado */}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b78bff] via-[#7e22ce] to-[#4fd1c5] animate-gradient-neon drop-shadow-[0_12px_30px_rgba(126,34,206,0.45)]">Ferrooms</span>
          </h1>

          <p className="mt-6 text-gray-300 max-w-xl">Renta servidores de videojuegos con rendimiento profesional, panel fácil de usar e integración lista para Pterodactyl. Optimizado para comunidades gamer.</p>

          <div className="mt-6 flex gap-4">
            <a href="#plans" className="px-5 py-3 rounded-md bg-gradient-to-r from-primary/95 to-primary/70 font-medium shadow-neon">Ver planes</a>
            <a href="#support" className="px-5 py-3 rounded-md border border-white/10 text-gray-300">Contacto</a>
          </div>

          <div className="mt-8 flex items-center gap-4 text-sm text-gray-400">
            <div className="p-3 bg-white/5 rounded">🏷️ Mejor oferta: Red Stone</div>
            <div className="p-3 bg-white/5 rounded">⚡ SSD NVMe</div>
            <div className="p-3 bg-white/5 rounded">🔒 Integración Pterodactyl</div>
          </div>
        </motion.div>

        <motion.div className="relative" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.7 }}>
          <div className="w-full rounded-2xl p-6 bg-gradient-to-br from-white/3 to-white/6 border border-white/6 shadow-xl">
            <div className="grid grid-cols-2 gap-4">
              {PLANS.slice(0, 6).map(p => (
                <div key={p.id} className="p-3 rounded bg-white/4">
                  <h4 className="font-semibold text-sm text-gray-200">{p.name}</h4>
                  <div className="text-xs text-gray-400">{p.ram} GB · {p.storage}</div>
                  <div className="mt-2 text-white font-bold">${p.price} MXN</div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-xs text-gray-400">Estos son ejemplos — visita la sección de planes para ver todos.</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Games() {
  return (
    <section id="games" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-bold text-white">Juegos compatibles</h3>
        <p className="text-gray-400 mt-2">Comienza con Minecraft, Project Zomboid y más. Soporte para mods y configuraciones personalizadas.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {['Minecraft','Project Zomboid','CS:GO','Rust'].map(g => (
            <motion.div key={g} whileHover={{ y: -6 }} className="p-4 rounded-lg bg-white/3 border border-white/5">
              <div className="h-28 flex items-center justify-center opacity-90 font-semibold text-lg">{g}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PlanCard({ plan }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="p-6 rounded-2xl relative bg-gradient-to-tr from-white/6 to-white/3 border border-white/6 shadow-lg">
      {/* neon outline */}
      <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: '0 0 18px rgba(126,34,206,0.12), inset 0 0 28px rgba(126,34,206,0.02)' }} />

      <div className="flex items-center justify-between">
        <h4 className="font-semibold text-lg">{plan.name}</h4>
        <div className="text-sm text-gray-300">{plan.ram} GB</div>
      </div>

      <div className="mt-4 text-gray-300">{plan.storage}</div>

      <div className="mt-4 text-sm text-gray-400">{estimatePlayers(plan.ram)}</div>

      <div className="mt-6 flex items-end justify-between">
        <div>
          <div className="text-2xl font-bold">${plan.price} MXN</div>
          <div className="text-xs text-gray-400">/ mes</div>
        </div>
        <button className="px-4 py-2 rounded-md bg-gradient-to-r from-primary to-[#5eead4] hover:scale-105 transition shadow-neon">Rentar</button>
      </div>
    </motion.div>
  );
}

function Plans() {
  return (
    <section id="plans" className="py-20 bg-gradient-to-b from-[#07060a] to-[#060508]">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-bold text-white">Planes</h3>
        <p className="text-gray-400 mt-2">Elige el plan que mejor se adapte a tu comunidad.</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLANS.map(p => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Support() {
  return (
    <section id="support" className="py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h3 className="text-2xl font-bold text-white">Soporte</h3>
        <p className="text-gray-400 mt-2">Contáctanos o abre un ticket. También puedes unirte a nuestro Discord para soporte en vivo.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg bg-white/3 border border-white/5">
            <h4 className="font-semibold text-white">Contacta por correo</h4>
            <p className="text-gray-300 mt-2">Envía tus dudas y te responderemos lo antes posible.</p>
            <div className="mt-4">
              <form onSubmit={(e) => { e.preventDefault(); alert('Mensaje enviado (simulado)'); }}>
                <input className="w-full p-3 rounded bg-white/5 text-white" placeholder="Tu nombre" />
                <input className="w-full p-3 rounded bg-white/5 text-white mt-3" placeholder="Tu correo" />
                <textarea className="w-full p-3 rounded bg-white/5 text-white mt-3" rows={4} placeholder="Tu mensaje" />
                <button className="mt-3 px-4 py-2 rounded bg-primary/95">Enviar</button>
              </form>
            </div>
          </div>

          <div className="p-6 rounded-lg bg-white/4 border border-white/5 flex flex-col justify-between">
            <div>
              <h4 className="font-semibold text-white">Soporte técnico</h4>
              <p className="text-gray-300 mt-2">Guías rápidas y documentación para conectar tu servidor al panel Pterodactyl.</p>
            </div>

            <div className="mt-4 text-sm text-gray-400">Enlaces: Discord · Documentación · Tickets</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 border-t border-white/5 mt-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="font-semibold">Ferrooms</div>
          <div className="text-sm text-gray-400">© {new Date().getFullYear()} Ferrooms. Todos los derechos reservados.</div>
        </div>

        <div className="flex items-center gap-4 text-gray-400">
          <a href="#" className="group p-2 rounded hover:text-white transition">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              <span className="hidden sm:inline">Discord</span>
            </div>
          </a>
          <a href="#" className="group p-2 rounded hover:text-white transition">
            <div className="flex items-center gap-2">
              <Twitter className="w-5 h-5" />
              <span className="hidden sm:inline">X</span>
            </div>
          </a>
          <a href="#" className="group p-2 rounded hover:text-white transition">
            <div className="flex items-center gap-2">
              <Youtube className="w-5 h-5" />
              <span className="hidden sm:inline">YouTube</span>
            </div>
          </a>
          <a href="mailto:contacto@ferrooms.local" className="group p-2 rounded hover:text-white transition">
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5" />
              <span className="hidden sm:inline">Correo</span>
            </div>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <div className="min-h-screen text-white bg-secondary selection:bg-primary/60">
      <Navbar onOpenLogin={() => setLoginOpen(true)} />

      <main className="pt-28">
        <Hero />
        <Games />
        <Plans />
        <Support />
        <Footer />
      </main>

      {/* Login modal simple UI-only */}
      {loginOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-[#0b0a0d] rounded-2xl p-6 w-full max-w-md border border-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-primary/80 flex items-center justify-center">FR</div>
                <div>
                  <div className="font-semibold">Iniciar sesión</div>
                  <div className="text-xs text-gray-400">Usa tus credenciales de Ferrooms</div>
                </div>
              </div>
              <button onClick={() => setLoginOpen(false)} className="text-gray-400">Cerrar</button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); alert('Iniciar sesión (simulado)'); }} className="mt-4">
              <input className="w-full p-3 rounded bg-white/5 text-white" placeholder="Correo" />
              <input type="password" className="w-full p-3 rounded bg-white/5 text-white mt-3" placeholder="Contraseña" />
              <div className="flex items-center justify-end gap-3 mt-4">
                <button onClick={() => setLoginOpen(false)} className="px-4 py-2 rounded border border-white/5">Cancelar</button>
                <button type="submit" className="px-4 py-2 rounded bg-primary/95">Entrar</button>
              </div>
            </form>

          </motion.div>
        </motion.div>
      )}

      {/* Extra styles for neon animation - Tailwind arbitrary classes used in markup rely on these utilities existing in your tailwind build */}
      <style>{`
        @keyframes gradient-neon {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-neon {
          background-size: 200% 200%;
          animation: gradient-neon 6s ease infinite;
        }
        .shadow-neon { box-shadow: 0 8px 30px rgba(126,34,206,0.18); }
      `}</style>
    </div>
  );
}
