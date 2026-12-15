'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { ArrowRight, Download, FolderOpen, BookOpen, Building2 } from 'lucide-react';
import Image from 'next/image';

// Bleu nuit du fond (même valeur que la barre de navigation)
const NAVY = '#0A1630';

export default function Hero() {
  const [displayedName, setDisplayedName] = useState('');
  const fullName = 'Don Belly Star Ndanga';

  // Effet machine à écrire sur le nom
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullName.length) {
        setDisplayedName(fullName.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 45);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[70vh] flex items-center overflow-hidden text-white"
      style={{ backgroundColor: NAVY }}
    >
      {/* ============ PHOTO EN FOND, À DROITE ============ */}
      <div className="absolute inset-y-0 right-0 w-full lg:w-[60%]">
        <Image
          src="/Profile.png"
          alt="Don Belly Star Ndanga"
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-top"
        />
        {/* Voile bleu qui assombrit toute la photo (mur blanc compris) */}
        <div className="absolute inset-0" style={{ backgroundColor: NAVY, opacity: 0.42 }} />
      </div>

      {/* ============ DÉGRADÉ INTENSE DEPUIS LA GAUCHE (desktop) ============ */}
      <div
        className="absolute inset-0 hidden lg:block pointer-events-none"
        style={{
          background: `linear-gradient(to right, ${NAVY} 0%, ${NAVY} 45%, rgba(10,22,48,0.85) 52%, rgba(10,22,48,0.4) 57%, rgba(10,22,48,0) 62%)`,
        }}
      />

      {/* ============ VOILE SUR MOBILE (le texte passe sur la photo) ============ */}
      <div
        className="absolute inset-0 lg:hidden pointer-events-none"
        style={{
          background: `linear-gradient(to top, ${NAVY} 0%, ${NAVY} 45%, rgba(10,22,48,0.75) 100%)`,
        }}
      />

      {/* ============ CONTENU ============ */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 pt-24 pb-12 w-full">
        <div className="max-w-xl">
          {/* 1. EN RECHERCHE D'ALTERNANCE */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-4"
          >
            <p
              className="text-xl md:text-2xl font-bold text-white/90 mb-1"
              style={{ fontFamily: '"Caveat", cursive' }}
            >
              Disponible maintenant
            </p>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold tracking-tight text-sky-400 leading-tight">
              En recherche d&apos;alternance
            </h2>
          </motion.div>

          {/* 2. NOM — effet machine à écrire */}
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-4 text-white min-h-[1.2em]"
          >
            {displayedName}
            <span className="inline-block w-[3px] h-[0.9em] bg-white ml-1 animate-pulse align-middle" />
          </motion.h1>

          {/* 3. DEVELOPPEUR FULL STACK + CAMPUS YNOV */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-4"
          >
            <div className="text-xl md:text-2xl font-semibold text-white/90">
              Développeur Full Stack
            </div>
            <div className="flex flex-wrap items-center gap-x-1 gap-y-1 font-semibold text-sm md:text-base text-white/80 mt-2">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-sky-400" />
                Mastère 1 Expert en Développement Full Stack
              </span>
              <span className="text-white/40">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-sky-400" />
                Campus Ynov Toulouse
              </span>
            </div>
          </motion.div>

          {/* 4. 3 MOTS SÉPARÉS PAR DES POINTS */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm md:text-base text-white/85 font-medium mb-4"
          >
            <span>Conception</span>
            <span className="text-sky-400">•</span>
            <span>Automatisation</span>
            <span className="text-sky-400">•</span>
            <span>Déploiement continu</span>
          </motion.div>

          {/* 5. DESCRIPTION BRÈVE — manuscrite */}
          <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap" rel="stylesheet" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-xl mb-6 leading-snug"
            style={{ fontFamily: '"Caveat", cursive' }}
          >
            &quot; <span className="text-white font-bold">Comprendre</span> les besoins,{' '}
            <span className="text-white font-bold">concevoir</span> la solution,{' '}
            <span className="text-white font-bold">livrer</span> une application métier pensée pour ses utilisateurs.&quot;
          </motion.p>

          {/* 6. BOUTONS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="flex flex-wrap gap-3"
          >
            {/* Voir mes projets : bouton principal bleu vif */}
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 bg-sky-400 hover:bg-sky-300 text-[#0A1630] rounded-xl font-semibold shadow-lg shadow-sky-500/20 transition-colors"
            >
              <FolderOpen className="w-4 h-4" />
              Voir mes projets
              <ArrowRight className="w-4 h-4" />
            </motion.a>

            {/* Télécharger le CV : bouton contour */}
            <motion.a
              href="/cv.pdf"
              download="CV-Don-Belly-Star-Ndanga.pdf"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 border border-white/25 hover:border-white/50 bg-white/5 rounded-xl font-medium transition-colors text-white"
            >
              <Download className="w-4 h-4" />
              Télécharger le CV
            </motion.a>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
