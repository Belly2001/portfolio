'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Accueil', href: '#hero' },
  { label: 'À propos', href: '#presentation' },
  { label: 'Projets', href: '#projects' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Parcours', href: '#parcours' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Barre flottante bleu nuit, arrondie, qui reste en haut */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-4"
      >
        <div
          className={`max-w-6xl mx-auto px-5 lg:px-6 py-3 flex items-center justify-between rounded-2xl border border-white/10 backdrop-blur-xl transition-all duration-300 ${
            scrolled ? 'bg-[#0A1630]/90 shadow-lg shadow-black/20' : 'bg-[#0A1630]/60'
          }`}
        >
          {/* NAV DESKTOP */}
          <ul className="hidden md:flex flex-1 items-center justify-center gap-10 lg:gap-12">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative py-1 text-base font-semibold text-white/90 hover:text-white transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:w-full after:rounded-full after:bg-sky-400 after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* BOUTON D'ACTION DESKTOP */}
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#0A1630] text-sm font-semibold transition-colors"
          >
            Me contacter
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* BURGER MOBILE */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden ml-auto flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 border border-white/15 text-white"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* MENU MOBILE */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-4 right-4 z-40 md:hidden bg-[#0A1630] rounded-2xl border border-white/10 shadow-xl p-4"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-base font-semibold text-white/90 hover:bg-white/5 hover:text-white rounded-lg transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-base font-semibold bg-sky-400 text-[#0A1630] rounded-lg text-center"
                >
                  Me contacter
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
