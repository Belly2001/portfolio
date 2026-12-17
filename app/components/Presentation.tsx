'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Presentation() {
  return (
    <section id="presentation" className="relative pt-8 pb-10 lg:pt-10 lg:pb-14 bg-[#FCFCFD] text-neutral-900 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* ============ EN-TÊTE : « À propos de moi » + « Qui suis-je ? » ============ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-5 lg:mb-6"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-[2px] bg-blue-600" />
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              À propos de moi
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A1630]">
            Qui suis-je ?
          </h2>
        </motion.div>

        {/* ============ GRID : PHOTO (plus large) | TEXTE ============ */}
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-14 items-start">
          
          {/* ============ COLONNE GAUCHE : PHOTO WORKSPACE GRANDE ============ */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Photo workspace */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl ring-2 ring-white"
            >
              <Image
                src="/Presentation.webp"
                alt="Don dans son environnement de développement Full Stack"
                fill
                className="object-cover"
                priority
              />
            </motion.div>

          </motion.div>

          {/* ============ COLONNE DROITE : TEXTE ============ */}
          <div>
            {/* Titre engagé */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-6"
            >
              Développeur full stack animé par l&apos;envie de{' '}
              <span className="text-blue-600">construire des produits qui ont du sens</span>.
            </motion.h2>

            {/* Paragraphe 1 - Mon besoin */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base md:text-lg text-neutral-700 leading-relaxed mb-5"
            >
              Fort d'une expérience <span className="text-neutral-900 font-semibold">full stack</span> : des projets menés de la conception au déploiement, mon besoin aujourd&apos;hui est de <span className="text-blue-600 font-semibold">continuer à apprendre auprès de professionnels</span> et de me confronter à des problématiques métier réelles.
            </motion.p>

            {/* Paragraphe 2 - Mon parcours */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-base md:text-lg text-neutral-700 leading-relaxed mb-5"
            >
              Après ma <span className="text-neutral-900 font-semibold">Licence MIASHS</span> parcours Informatique, j&apos;ai intégré le Mastère Expert en Développement Full Stack au <span className="text-neutral-900 font-semibold">Campus Ynov Toulouse</span> pour approfondir encore plus mes bases.
            </motion.p>

            {/* Paragraphe 3 - Ma passion */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-base md:text-lg text-neutral-700 leading-relaxed"
            >
              <span className="text-blue-600 font-bold">Ce qui me passionne</span> : donner vie aux <span className="text-neutral-900 font-semibold">applications métier</span> qui répondent vraiment aux besoins de leurs utilisateurs.
            </motion.p>


          </div>
        </div>
      </div>
    </section>
  );
}