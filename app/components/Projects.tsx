'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef, useCallback } from 'react';
import { ExternalLink, ArrowRight, X, ImageIcon } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import Image from 'next/image';

type Project = {
  title: string;
  description: string;
  tech: string[];
  image?: string; // capture du projet, ex : '/projects/carbon-footprint.webp'
  github?: string;
  liveUrl?: string;
  isPrivate?: boolean; // true = projet d'entreprise, affiche "Projet privé"
  // Textes détaillés affichés dans la fenêtre (à remplir plus tard)
  details?: {
    contexte?: string;
    role?: string;
    difficulte?: string;
    appris?: string;
  };
};

const PROJECTS: Project[] = [
  {
    title: 'MonitorCostSupplier',
    description: 'Outil interne de suivi des coûts fournisseurs. Dashboard analytique interactif avec filtres temporels et vues comparatives.',
    tech: ['Next.js', 'React', 'Recharts', 'API REST', 'JWT'],
    isPrivate: true,
    image: '/projects/monitorcostsupplier.webp',
  },
  {
    title: 'League of Stones',
    description: "Jeu de cartes multijoueur en ligne inspiré de Hearthstone. Matchmaking, deck personnalisé de 20 cartes et combat tour par tour.",
    tech: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Docker', 'JWT'],
    github: 'https://github.com/Belly2001/league-of-stones',
    image: '/projects/league-of-stones.webp',
  },
  {
    title: 'Carbon Footprint',
    description: "Calculateur d'empreinte carbone hebdomadaire pour étudiants, avec visualisations et conseils personnalisés.",
    tech: ['Next.js', 'React', 'Chart.js', 'API Impact CO2'],
    github: 'https://github.com/Belly2001/carbon-footprint',
    liveUrl: 'https://carbon-footprint-gules.vercel.app',
    image: '/projects/carbon-footprint.webp',
  },
  {
    title: 'Schedule App',
    description: "Application full-stack d'automatisation des emplois du temps des enseignants, avec export PDF.",
    tech: ['React', 'Django', 'PostgreSQL'],
    github: 'https://github.com/ProjetMiashs/AppEmploiDuTemps',
    liveUrl: 'https://app-emploi-du-temps.vercel.app',
    image: '/projects/schedule-app.webp',
  },
  {
    title: 'WeatherCheck',
    description: 'Application météo en temps réel avec prévisions sur 5 jours, température, vent et humidité.',
    tech: ['Next.js', 'React', 'OpenWeatherMap API'],
    github: 'https://github.com/Belly2001/WeatherCheck',
    liveUrl: 'https://weather-check-mu.vercel.app',
    image: '/projects/weathercheck.webp',
  },
  {
    title: 'Dungeon Battle',
    description: "Un simulateur de combat automatique développé en C++",
    tech: ['C++'],
    github: 'https://github.com/Belly2001/Dungeon-Auto-Battle',
  },
  {
    title: 'Declaration',
    description: 'Application de Gestion des Rapports Quotidiens de Vol (RQV).',
    tech: ['Java', 'POO'],
  },
  {
    title: 'DreamPark',
    description: 'Application en Python pour la gestion des parkings.',
    tech: ['Python'],
    github: 'https://github.com/Belly2001/DreamPark',
  },
];

// Nombre de projets affichés au départ, puis à chaque clic sur « Charger plus »
const INITIAL_COUNT = 6;
const STEP = 3;

const NAVY = '#0A1630';

/* ============ ÉTIQUETTES DE TECHNOS ============ */
function TechTags({ tech }: { tech: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tech.map((t) => (
        <span
          key={t}
          className="px-2 py-0.5 text-xs font-medium bg-sky-50 text-[#0A1630] rounded-md border border-sky-100"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/* ============ IMAGE OU EMPLACEMENT NEUTRE ============ */
function ProjectVisual({
  project,
  sizes,
  fit = 'cover',
}: {
  project: Project;
  sizes: string;
  fit?: 'cover' | 'contain';
}) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`Capture du projet ${project.title}`}
        fill
        sizes={sizes}
        className={fit === 'cover' ? 'object-cover object-top' : 'object-contain p-4 md:p-6'}
      />
    );
  }
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-100 text-slate-400">
      <ImageIcon className="w-8 h-8" />
      <span className="text-xs font-medium">Capture à venir</span>
    </div>
  );
}

/* ============ LIENS CODE / DÉMO ============ */
function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex items-center gap-4">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
        >
          <Github className="w-4 h-4" />
          <span>Code</span>
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm text-sky-700 hover:text-sky-900 font-medium transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Démo</span>
        </a>
      )}
      {project.isPrivate && (
        <span className="text-xs text-neutral-400 italic">Projet privé</span>
      )}
    </div>
  );
}

/* ============ CARTE : CAPTURE DANS UN CADRE DE NAVIGATEUR ============ */
function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
      className="group flex flex-col bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
    >
      {/* Capture qui remplit tout le haut de la carte */}
      <button
        type="button"
        onClick={onOpen}
        className="relative block w-full aspect-[16/10] overflow-hidden cursor-pointer"
        aria-label={`Voir le détail du projet ${project.title}`}
      >
        <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500">
          <ProjectVisual project={project} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
        </div>
      </button>

      {/* Contenu */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-lg font-bold text-neutral-900 leading-tight mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-neutral-600 leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>
        <div className="mb-4">
          <TechTags tech={project.tech} />
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-neutral-100">
          <ProjectLinks project={project} />
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0A1630] hover:text-sky-700 transition-colors"
          >
            En savoir plus
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/* ============ FENÊTRE DE DÉTAIL : PHOTO FIXE À GAUCHE, TEXTE QUI DÉFILE À DROITE ============ */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // 1. Fermeture avec la touche Échap
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    // 2. On bloque le défilement de la page derrière
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const sections = [
    { label: 'Contexte', text: project.details?.contexte },
    { label: 'Mon rôle', text: project.details?.role },
    { label: 'Difficulté rencontrée', text: project.details?.difficulte },
    { label: "Ce que j'ai appris", text: project.details?.appris },
  ].filter((section) => section.text);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 md:p-6"
      onClick={onClose} // 3. Fermeture par un clic à côté
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col md:flex-row w-full h-full md:h-[85vh] md:max-w-5xl bg-white md:rounded-2xl overflow-hidden shadow-2xl"
      >
        {/* Croix de fermeture */}
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-3 right-3 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white/90 border border-neutral-200 text-neutral-800 hover:bg-white shadow"
        >
          <X className="w-5 h-5" />
        </button>

        {/* GAUCHE : photo fixe (en haut sur mobile) */}
        <div
          className="relative shrink-0 h-56 sm:h-72 md:h-full md:w-1/2"
          style={{ backgroundColor: NAVY }}
        >
          <ProjectVisual project={project} sizes="(min-width: 768px) 50vw, 100vw" fit="contain" />
        </div>

        {/* DROITE : texte qui défile */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10">
          <h3
            id="project-modal-title"
            className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-4 pr-10"
          >
            {project.title}
          </h3>

          <div className="mb-5">
            <TechTags tech={project.tech} />
          </div>

          <div className="mb-6">
            <ProjectLinks project={project} />
          </div>

          <p className="text-base text-neutral-700 leading-relaxed mb-6">
            {project.description}
          </p>

          {sections.map((section) => (
            <div key={section.label} className="mb-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-sky-700 mb-2">
                {section.label}
              </h4>
              <p className="text-base text-neutral-700 leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============ SECTION PROJETS ============ */
export default function Projects() {
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);

  const visibleProjects = PROJECTS.slice(0, visibleCount);
  const hasMore = visibleCount < PROJECTS.length;

  return (
    <section id="projects" className="relative pt-4 pb-16 lg:pt-6 lg:pb-20 bg-[#FCFCFD] text-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* ============ CADRE BLEU GLACIER ============ */}
      <div className="rounded-[32px] bg-[#E2EEFA] px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
        {/* ============ TITRE ============ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="inline-block mb-6 px-6 py-2.5 rounded-full bg-[#0A1630] text-white text-base md:text-lg font-semibold">
            Projets
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Ce que j&apos;ai construit
          </h2>
        </motion.div>

        {/* ============ GRILLE DE PROJETS ============ */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onOpen={() => setSelected(project)}
            />
          ))}
        </div>

        {/* ============ BOUTON CHARGER PLUS ============ */}
        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + STEP)}
              className="px-8 py-4 rounded-xl border border-[#0A1630] text-[#0A1630] font-semibold hover:bg-[#0A1630] hover:text-white transition-colors"
            >
              Charger plus
            </button>
          </div>
        )}
      </div>
      </div>

      {/* ============ FENÊTRE DE DÉTAIL ============ */}
      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}
