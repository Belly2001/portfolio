'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef, useCallback } from 'react';
import { ExternalLink, ArrowRight, X, ImageIcon } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import Image from 'next/image';
import SkillsMarquee from './SkillsMarquee';

type Project = {
  title: string;
  description: string;
  tech: string[];
  image?: string; // capture du projet, ex : '/projects/carbon-footprint-mockup.webp'
  github?: string;
  liveUrl?: string;
  isPrivate?: boolean; // true = projet d'entreprise, affiche "Projet privé"
  badge?: string; // petite mention affichée dans la fenêtre, ex : 'Stage'
  // Contenu affiché dans la fenêtre de détail
  details?: {
    projet?: string; // « Le projet » : à quoi il sert, comment il marche
    fonctionnalites?: string[]; // « Fonctionnalités »
  };
};

const PROJECTS: Project[] = [
  {
    title: 'CANTOR',
    description: "Application web progressive (PWA) de gestion de chorale, avec transcription automatique des paroles par l'IA (API Claude).",
    tech: ['Next.js', 'React', 'TypeScript', 'Supabase', 'API Claude'],
    image: '/projects/cantor-bureau.webp',
    liveUrl: 'https://cantor-six.vercel.app',
    details: {
      projet: "Application web progressive (PWA) qui centralise la vie d'une chorale : messes, répétitions, chants, annonces, présences et cotisations. L'IA transcrit et met en forme automatiquement les paroles des chants à partir de documents Word, de PDF ou de photos.",
      fonctionnalites: [
        "Transcription et mise en forme automatique des paroles (OCR + IA via l'API Claude) depuis Word, PDF et photos",
        "Catalogue de chants, feuilles de messe et calendrier des messes et répétitions",
        "Annonces, suivi des présences et des cotisations des choristes",
        "Base PostgreSQL sous Supabase sécurisée par des règles RLS",
        "Authentification et vérification des rôles côté serveur (Server Actions, API Routes)",
        "Installable sur mobile et ordinateur (PWA)",
      ],
    },
  },
  {
    title: 'MonitorCostSupplier',
    description: 'Outil interne de suivi des coûts fournisseurs. Dashboard analytique interactif avec filtres temporels et vues comparatives.',
    tech: ['Next.js', 'React', 'Recharts', 'API REST', 'JWT'],
    isPrivate: true,
    image: '/projects/monitorcostsupplier.webp',
    badge: "Stage",
    details: {
      projet: "Outil interne de suivi des coûts fournisseurs. Il rassemble les dépenses dans un tableau de bord analytique interactif, avec des filtres par période et des vues comparatives.",
      fonctionnalites: [
        "Tableau de bord analytique avec graphiques (Recharts)",
        "Filtres temporels pour analyser une période précise",
        "Vues comparatives des coûts",
        "Données récupérées via une API REST",
        "Accès sécurisé par authentification JWT",
      ],
    },
  },
  {
    title: 'League of Stones',
    description: "Jeu de cartes multijoueur en ligne inspiré de Hearthstone. Matchmaking, deck personnalisé de 20 cartes et combat tour par tour.",
    tech: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Docker', 'JWT'],
    github: 'https://github.com/Belly2001/league-of-stones',
    image: '/projects/league-of-stones-mockup.webp',
    details: {
      projet: "Jeu de cartes multijoueur en ligne inspiré de Hearthstone et de League of Legends. Deux joueurs s'affrontent en temps réel : chacun construit un deck de 20 cartes de champions, puis combat au tour par tour jusqu'à réduire à zéro les points de vie de l'adversaire.",
      fonctionnalites: [
        "Inscription et connexion des joueurs",
        "Matchmaking : création de partie, envoi et acceptation de défis",
        "Construction d'un deck de 20 cartes parmi les champions disponibles",
        "Combat au tour par tour avec pioche automatique et jusqu'à 5 cartes sur le plateau",
        "Attaques entre cartes ou directement sur l'adversaire, qui démarre avec 150 PV",
      ],
    },
  },
  {
    title: 'Carbon Footprint',
    description: "Calculateur d'empreinte carbone hebdomadaire pour étudiants, avec visualisations et conseils personnalisés.",
    tech: ['Next.js', 'React', 'Chart.js', 'API Impact CO2'],
    github: 'https://github.com/Belly2001/carbon-footprint',
    liveUrl: 'https://carbon-footprint-gules.vercel.app',
    image: '/projects/carbon-footprint-mockup.webp',
    details: {
      projet: "Application web qui calcule son empreinte carbone. On répond à quelques questions sur ses habitudes (déplacements, alimentation, usage du numérique) et l'application affiche un bilan chiffré, des graphiques et des conseils pour réduire son impact.",
      fonctionnalites: [
        "Formulaire en 3 étapes : transport, alimentation, numérique",
        "Score total en kg de CO₂ par semaine",
        "Graphique en camembert de la répartition des émissions",
        "Comparaison avec la moyenne française",
        "Conseils personnalisés selon le profil",
        "Facteurs d'émission issus de l'API Impact CO2 de l'ADEME",
      ],
    },
  },
  {
    title: 'Schedule App',
    description: "Application full-stack d'automatisation des emplois du temps des enseignants, avec export PDF.",
    tech: ['React', 'Django', 'PostgreSQL'],
    github: 'https://github.com/ProjetMiashs/AppEmploiDuTemps',
    liveUrl: 'https://app-emploi-du-temps.vercel.app',
    image: '/projects/schedule-app-mockup.webp',
    details: {
      projet: "Application de gestion des emplois du temps universitaires. Elle génère automatiquement l'emploi du temps d'une formation à partir des enseignants, des matières, des salles et des disponibilités, avec un espace pour l'administration et un autre pour les enseignants.",
      fonctionnalites: [
        "Génération automatique de l'emploi du temps par formation",
        "Espace administrateur : enseignants, salles, départements et inscriptions",
        "Espace enseignant : emploi du temps, disponibilités et choix des matières",
        "Demandes des enseignants traitées par l'administration",
        "Notifications envoyées aux enseignants",
        "Export de l'emploi du temps en PDF",
      ],
    },
  },
  {
    title: 'WeatherCheck',
    description: 'Application météo en temps réel avec prévisions sur 5 jours, température, vent et humidité.',
    tech: ['Next.js', 'React', 'OpenWeatherMap API'],
    github: 'https://github.com/Belly2001/WeatherCheck',
    liveUrl: 'https://weather-check-mu.vercel.app',
    image: '/projects/weathercheck-mockup.webp',
    details: {
      projet: "Application météo en temps réel. On tape le nom d'une ville et on obtient directement la température, le vent, l'humidité et les prévisions sur 5 jours, grâce à l'API OpenWeatherMap.",
      fonctionnalites: [
        "Recherche de ville avec résultats instantanés",
        "Météo actuelle : température, ressenti, vent et humidité",
        "Prévisions sur 5 jours avec icônes",
        "Page d'accueil avec des vidéos de fond qui changent automatiquement",
        "Galerie d'images avec transitions fluides",
        "Interface responsive, utilisable sur mobile",
      ],
    },
  },
  {
    title: 'Dungeon Battle',
    description: "Un simulateur de combat automatique développé en C++",
    tech: ['C++'],
    github: 'https://github.com/Belly2001/Dungeon-Auto-Battle',
    image: '/projects/dungeon-blur.webp',
    details: {
      projet: "Programme en C++ qui simule un combat automatique entre deux équipes de héros. Chaque joueur réunit jusqu'à 6 héros, puis les duels s'enchaînent en manches, au tour par tour, jusqu'à la victoire d'une équipe.",
      fonctionnalites: [
        "6 classes de héros : Guerrier, Mage, Archer, Assassin, Paladin et Druide",
        "Une capacité propre à chaque classe : rage, coup critique, soin, coup fatal…",
        "Statistiques par héros : PV, attaque, défense et vitesse",
        "Génération aléatoire des héros, sélection d'équipe manuelle ou automatique",
        "Mode « combat rapide » qui lance un affrontement complet",
        "Programmation orientée objet : une classe de base et une classe par type de héros",
      ],
    },
  },
  {
    title: 'Declaration',
    description: 'Application de Gestion des Rapports Quotidiens de Vol (RQV).',
    tech: ['Java', 'POO'],
    image: '/projects/declaration-blur.webp',
    details: {
      projet: "Application de gestion des Rapports Quotidiens de Vol (RQV), développée en Java selon une approche orientée objet.",
    },
  },
  {
    title: 'DreamPark',
    description: 'Application en Python pour la gestion des parkings.',
    tech: ['Python'],
    image: '/projects/dreampark-projet.webp',
    github: 'https://github.com/Belly2001/DreamPark',
    details: {
      projet: "Application en Python de gestion d'un parking de quelques places réparties sur quelques niveaux, de tailles différentes. À l'arrivée, chaque voiture est placée sur une place adaptée à ses dimensions, puis le montant à payer est calculé à la sortie.",
      fonctionnalites: [
        "Attribution automatique d'une place compatible avec la longueur et la hauteur du véhicule",
        "Ticket remis à l'entrée",
        "Calcul du montant à la sortie selon la durée de stationnement",
        "Statistiques : nombre de voitures, chiffre d'affaires et durée",
        "Interface en console",
        "Architecture MVC (modèles, vues, contrôleurs) avec tests unitaires",
      ],
    },
  },
];

// Nombre de projets affichés au départ, puis à chaque clic sur « Voir plus »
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

  const fonctionnalites = project.details?.fonctionnalites ?? [];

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
          {project.badge && (
            <span className="inline-block mb-3 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-semibold uppercase tracking-wider">
              {project.badge}
            </span>
          )}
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

          {/* LE PROJET */}
          <div className="mb-7">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-sky-700 mb-2">
              Le projet
            </h4>
            <p className="text-base text-neutral-700 leading-relaxed">
              {project.details?.projet ?? project.description}
            </p>
          </div>

          {/* FONCTIONNALITÉS */}
          {fonctionnalites.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-sky-700 mb-3">
                Fonctionnalités
              </h4>
              <ul className="space-y-2">
                {fonctionnalites.map((item) => (
                  <li key={item} className="flex gap-3 text-base text-neutral-700 leading-relaxed">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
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

        {/* ============ BOUTON VOIR PLUS ============ */}
        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + STEP)}
              className="px-8 py-4 rounded-xl border border-[#0A1630] text-[#0A1630] font-semibold hover:bg-[#0A1630] hover:text-white transition-colors"
            >
              Voir plus
            </button>
          </div>
        )}

        {/* ============ BANDEAUX DE COMPÉTENCES ============ */}
        <div className="mt-14">
          <SkillsMarquee />
        </div>
      </div>
      </div>

      {/* ============ FENÊTRE DE DÉTAIL ============ */}
      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}
