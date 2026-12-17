'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Music } from 'lucide-react';

type Item = {
  period: string;
  title: string;
  place: string;
  bullets?: string[];
  description?: string;
  current?: boolean;
  logo?: string;
  logoBg: string;
  stack?: string[];
  hardSkills?: string;
};

const EXPERIENCES: Item[] = [
  {
    period: '09/2026 → Présent',
    title: 'Développeur Full Stack · Bénévolat',
    place: 'Association Chœur Céleste · CANTOR',
    bullets: [
      "Conception et développement de CANTOR, une application web progressive (PWA) de gestion de la chorale",
      'Modélisation et sécurisation de la base PostgreSQL sous Supabase : règles RLS, authentification, vérification des rôles côté serveur',
      "Intégration de l'API Claude (Anthropic) pour transcrire et mettre en forme automatiquement les paroles (OCR + IA) depuis Word, PDF et photos",
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Docker', 'Supabase', 'API Claude'],
    current: true,
    // Remplace par '/parcours/cantor.webp' quand l'image ChatGPT sera prête
    logo: undefined,
    logoBg: '#0A1630',
  },
  {
    period: '04/2026 → 06/2026',
    title: 'Développeur Frontend · Stage',
    place: 'Totem Numérique · Toulouse',
    bullets: [
      "Conception et développement de MonitorCostSupplier, un outil interne de suivi des coûts fournisseurs, en méthode Agile (sprints, dailies, revues de sprint)",
      'Dashboard analytique interactif (graphiques dynamiques, filtres temporels, vues comparatives) pour visualiser les coûts et repérer les écarts entre fournisseurs',
      "Formulaire multi-fournisseurs avec validation côté client et consommation d'API REST sécurisées par JWT",
    ],
    stack: ['Next.js 14', 'React 18', 'JavaScript', 'Recharts', 'API REST', 'JWT', 'Docker', 'GitLab'],
    logo: '/parcours/totem-logo.png',
    logoBg: '#3B3B3B',
  },
  {
    period: '03/2022 → 10/2026',
    title: 'Employé polyvalent',
    place: 'Flunch · Roques · Blagnac · Labège',
    bullets: [
      'Gestion du stress et de la pression en période de forte affluence',
      'Gestion de tâches multiples et respect des procédures qualité',
    ],
    logo: '/parcours/flunch.svg',
    logoBg: '#FFFFFF',
  },
  {
    period: '2016 → 2021',
    title: 'Bénévole',
    place: "Communauté Sant'Egidio Burundi",
    description: "5 ans d'engagement associatif au service des personnes agées.",
    logo: '/parcours/santegidio.png',
    logoBg: '#192A68',
  },
];

const FORMATION: Item[] = [
  {
    period: '2026 → 2028',
    title: 'Mastère Expert en Développement Full Stack',
    place: 'Campus Ynov · Toulouse',
    description:
      "Titre RNCP niveau 7 « Expert en Développement Full Stack » (Bac+5).",
    hardSkills:
      "Intégration de l'IA générative (API de modèles de langage, RAG, prompt engineering), API REST en Clean Architecture, microservices et GraphQL, SQL avancé et MongoDB, TDD et tests de bout en bout, CI/CD, Docker et Kubernetes, sécurité OWASP et DevSecOps.",
    current: true,
    logo: '/parcours/ynov.svg',
    logoBg: '#FFFFFF',
  },
  {
    period: '2025 → 2026',
    title: 'Licence 3 MIASHS · Parcours Informatique',
    place: 'Université Toulouse - Jean Jaurès',
    logo: '/parcours/ut2j-logo.png',
    logoBg: '#FFFFFF',
  },
];

type Theme = { accent: string; place: string; line: string };

const SKY: Theme = { accent: '#7DD3FC', place: '#BAE6FD', line: 'rgba(125,211,252,0.35)' };
const VIOLET: Theme = { accent: '#C4B5FD', place: '#DDD6FE', line: 'rgba(196,181,253,0.35)' };

function Logo({ item }: { item: Item }) {
  return (
    <div
      className="relative w-12 h-12 md:w-14 md:h-14 rounded-xl border border-white/40 overflow-hidden flex-shrink-0 flex items-center justify-center shadow-[0_0_28px_rgba(255,255,255,0.35)]"
      style={{ background: item.logoBg }}
    >
      {item.logo ? (
        <Image src={item.logo} alt={item.place} fill className="object-contain p-1.5" sizes="56px" />
      ) : (
        <Music className="w-5 h-5 text-sky-400" />
      )}
    </div>
  );
}

function Timeline({
  title,
  icon: Icon,
  items,
  theme,
}: {
  title: string;
  icon: typeof Briefcase;
  items: Item[];
  theme: Theme;
}) {
  return (
    <div>
      <div
        className="flex items-center gap-2 pb-3 mb-8 border-b text-sm font-bold uppercase tracking-wider"
        style={{ color: theme.accent, borderColor: theme.line }}
      >
        <Icon className="w-4 h-4" />
        {title}
      </div>

      <ol className="relative ml-1.5 border-l" style={{ borderColor: theme.line }}>
        {items.map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            className="relative pl-6 md:pl-8 pb-9 last:pb-0"
          >
            <span
              className="absolute -left-[6px] top-1.5 w-[11px] h-[11px] rounded-full ring-4 ring-[#0A1630] shadow-[0_0_14px_rgba(255,255,255,0.6)]"
              style={{ background: theme.accent }}
            />

            <div className="flex items-center gap-3 mb-1.5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: theme.accent }}>
                {item.period}
              </span>
              {item.current && (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  En cours
                </span>
              )}
            </div>

            <div className="flex items-start gap-4">
              <Logo item={item} />
              <div className="min-w-0">
                <h4 className="text-base md:text-lg font-semibold text-white leading-snug">{item.title}</h4>
                <p className="text-sm font-semibold" style={{ color: theme.place }}>
                  {item.place}
                </p>

                {item.bullets && (
                  <ul className="mt-3 space-y-1.5 text-sm text-white/90 leading-relaxed">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex gap-2">
                        <span className="mt-[9px] h-1 w-1 rounded-full flex-shrink-0" style={{ background: theme.accent }} />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.description && (
                  <p className="mt-2 text-sm text-white/90 leading-relaxed">{item.description}</p>
                )}
                {item.hardSkills && (
                  <p className="mt-3 text-sm text-white/90 leading-relaxed">
                    <span className="font-bold" style={{ color: theme.place }}>Hard skills : </span>
                    {item.hardSkills}
                  </p>
                )}
                {item.stack && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.stack.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md text-[11px] font-semibold border text-white shadow-[0_0_10px_rgba(255,255,255,0.12)]"
                        style={{ borderColor: theme.line, background: 'rgba(255,255,255,0.08)' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export default function Parcours() {
  return (
    <section id="parcours" className="pt-8 pb-16 lg:pt-10 lg:pb-20 bg-[#0A1630]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <span className="inline-block mb-5 px-6 py-2.5 rounded-full bg-white text-[#0A1630] text-base md:text-lg font-semibold">
            Parcours
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Expériences & Formation
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-12">
          <Timeline title="Expériences" icon={Briefcase} items={EXPERIENCES} theme={SKY} />
          <Timeline title="Formation" icon={GraduationCap} items={FORMATION} theme={VIOLET} />
        </div>
      </div>
    </section>
  );
}
