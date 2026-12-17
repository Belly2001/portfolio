'use client';

import { motion } from 'framer-motion';
import { Palette, Server, Database, Wrench } from 'lucide-react';
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiTailwindcss, SiHtml5, SiCss,
  SiDjango, SiPython, SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiSqlite,
  SiGit, SiGithub, SiGitlab, SiDocker, SiVercel, SiPostman, SiRender, SiBootstrap,
  SiSupabase, SiAngular, SiFirebase, SiMariadb, SiMysql, SiChartdotjs,
  SiCplusplus, SiGo, SiPhp, SiGnubash, SiJsonwebtokens, SiClaude,
  SiIntellijidea, SiEclipseide,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { VscVscode } from 'react-icons/vsc';
import { TbSql, TbApi, TbArrowsExchange, TbFileTypeCss } from 'react-icons/tb';

type Skill = {
  name: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  color: string;
};
type Category = {
  title: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  skills: Skill[];
};

const CATEGORIES: Category[] = [
  {
    title: 'Frontend',
    icon: Palette,
    skills: [
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
      { name: 'Angular', icon: SiAngular, color: '#DD0031' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
      { name: 'CSS Modules', icon: TbFileTypeCss, color: '#1572B6' },
      { name: 'Chart.js', icon: SiChartdotjs, color: '#FF6384' },
      { name: 'AJAX', icon: TbArrowsExchange, color: '#0A1630' },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Java', icon: FaJava, color: '#007396' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'Go', icon: SiGo, color: '#00ADD8' },
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
      { name: 'Django', icon: SiDjango, color: '#092E20' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express', icon: SiExpress, color: '#000000' },
      { name: 'API REST', icon: TbApi, color: '#0A1630' },
      { name: 'JWT', icon: SiJsonwebtokens, color: '#000000' },
      { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
      { name: 'API Claude', icon: SiClaude, color: '#D97757' },
    ],
  },
  {
    title: 'Bases de données',
    icon: Database,
    skills: [
      { name: 'SQL', icon: TbSql, color: '#0A1630' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MariaDB', icon: SiMariadb, color: '#003545' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'SQLite', icon: SiSqlite, color: '#003B57' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFCA28' },
    ],
  },
  {
    title: 'Outils & DevOps',
    icon: Wrench,
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#181717' },
      { name: 'GitLab', icon: SiGitlab, color: '#FC6D26' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Bash', icon: SiGnubash, color: '#4EAA25' },
      { name: 'Vercel', icon: SiVercel, color: '#000000' },
      { name: 'Render', icon: SiRender, color: '#46E3B7' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
      { name: 'IntelliJ', icon: SiIntellijidea, color: '#000000' },
      { name: 'Eclipse', icon: SiEclipseide, color: '#2C2255' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative pt-8 pb-14 lg:pt-10 lg:pb-20 bg-[#F3F8FD] text-neutral-900 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12">
        {/* ============ TITRE ============ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="inline-block mb-5 px-6 py-2.5 rounded-full bg-[#0A1630] text-white text-base md:text-lg font-semibold">
            Compétences
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#0A1630]">
            Ma boîte à outils
          </h2>
        </motion.div>

        {/* ============ GRILLE DES CATÉGORIES ============ */}
        <div className="grid md:grid-cols-2 gap-5">
          {CATEGORIES.map((category, categoryIndex) => {
            const CategoryIcon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                className="relative bg-white rounded-2xl border border-[#D6E4F3] p-4 shadow-sm hover:shadow-lg transition-shadow"
              >
                {/* En-tête catégorie : carré bleu nuit, icône bleu ciel */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-[#0A1630] flex items-center justify-center">
                    <CategoryIcon className="w-4 h-4 text-sky-400" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0A1630]">
                    {category.title}
                  </h3>
                </div>

                {/* Grille des skills, plus compacte */}
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {category.skills.map((skill, skillIndex) => {
                    const SkillIcon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.4,
                          delay: categoryIndex * 0.1 + skillIndex * 0.05,
                        }}
                        className="group/skill flex flex-col items-center gap-1.5 px-1 py-2 rounded-lg bg-[#EEF6FC] border border-transparent hover:border-sky-300 hover:bg-white transition-colors cursor-default"
                      >
                        <SkillIcon
                          className="w-6 h-6 transition-transform group-hover/skill:scale-110"
                          style={{ color: skill.color }}
                        />
                        <span className="text-[11px] font-medium text-[#0A1630] text-center leading-tight">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
