import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Brain, BarChart3, Settings2, Code2, Cloud, Eye, Layout, Database, Users, Sparkles,
} from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTrack } from '../context/TrackContext';
import { fadeInUp, staggerContainer, itemVariants } from '../utils/animations';
import type { Skill } from '../types';

const categoryIcons: Record<string, React.ElementType> = {
  brain: Brain,
  'bar-chart': BarChart3,
  settings: Settings2,
  code: Code2,
  cloud: Cloud,
  eye: Eye,
  layout: Layout,
  database: Database,
  users: Users,
};

const skillTypeLabels: Record<Skill['category'], string> = {
  framework: 'Framework',
  language: 'Langage',
  tool: 'Outil',
  cloud: 'Cloud',
  concept: 'Concept',
};

type MasteryTier = {
  key: 'core' | 'active' | 'exploring';
  label: string;
  dots: number;
  dotColor: string;
  badgeClass: string;
};

const getTier = (level: number): MasteryTier => {
  if (level >= 70) {
    return {
      key: 'core',
      label: 'Maîtrisé',
      dots: 3,
      dotColor: 'bg-[var(--accent)]',
      badgeClass: 'text-[var(--accent)] bg-[var(--accent-soft)] border-transparent',
    };
  }
  if (level >= 35) {
    return {
      key: 'active',
      label: 'En pratique',
      dots: 2,
      dotColor: 'bg-[var(--accent-2)]',
      badgeClass: 'text-[var(--accent-2)] bg-[var(--accent-2-soft)] border-transparent',
    };
  }
  return {
    key: 'exploring',
    label: 'Exploration',
    dots: 1,
    dotColor: 'bg-neutral-400',
    badgeClass: 'text-neutral-500 bg-neutral-900/[0.04] border-neutral-900/[0.08]',
  };
};

const aiTools = [
  'NumPy', 'SciPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'Pandas',
  'FastAPI', 'PyTorch', 'TensorFlow', 'Keras', 'Kaggle', 'Claude Code',
];

const webTools = [
  'React', 'TypeScript', 'Vite', 'TailwindCSS', 'Framer Motion', 'HonoJS',
  'Node.js', 'PostgreSQL', 'Firebase', 'PHP', 'SQL', 'Git',
];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { skillCategories } = usePortfolioData();
  const { track } = useTrack();

  useEffect(() => {
    setActiveCategory(0);
  }, [track]);

  const safeIndex = activeCategory < skillCategories.length ? activeCategory : 0;
  const currentCategory = skillCategories[safeIndex];
  const toolCloud = track === 'web' ? webTools : aiTools;

  if (!currentCategory) return null;

  const CurrentIcon = categoryIcons[currentCategory.icon] || Sparkles;

  const sortedSkills = [...currentCategory.skills].sort((a, b) => b.level - a.level);
  const coreCount = sortedSkills.filter((s) => s.level >= 70).length;
  const activeCount = sortedSkills.filter((s) => s.level >= 35 && s.level < 70).length;
  const exploringCount = sortedSkills.filter((s) => s.level < 35).length;

  return (
    <section id="skills" className="py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          <motion.span variants={fadeInUp} className="section-tag">Chapitre 02</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-neutral-900">
            Compétences &amp; outils
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px min-w-[60px] bg-gradient-to-r from-neutral-900/20 to-transparent"
          />
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Category selector */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-2"
          >
            {skillCategories.map((cat, i) => {
              const active = safeIndex === i;
              const CatIcon = categoryIcons[cat.icon] || Sparkles;
              return (
                <button
                  key={cat.title}
                  onClick={() => setActiveCategory(i)}
                  className={`text-left px-4 py-3.5 rounded-2xl border transition-all duration-200 ${
                    active
                      ? 'bg-neutral-900 border-neutral-900 text-white shadow-[0_12px_26px_rgba(17,24,39,0.16)]'
                      : 'glass-pill border-neutral-900/[0.07] text-neutral-600 hover:text-neutral-900 hover:bg-white/85'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CatIcon className={`w-4 h-4 shrink-0 ${active ? 'text-current' : 'text-accent'}`} />
                    <span className="font-body text-sm font-medium">{cat.title}</span>
                  </div>
                </button>
              );
            })}
          </motion.div>

          {/* Skills display — qualitative matrix, no arbitrary percentage bars */}
          <motion.div
            key={`${track}-${safeIndex}`}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-3 glass-surface rounded-3xl p-7 sm:p-8 flex flex-col"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 mb-7 pb-5 border-b border-neutral-900/[0.08]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-neutral-900/[0.06] flex items-center justify-center text-accent shrink-0">
                  <CurrentIcon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-neutral-900">
                    {currentCategory.title}
                  </h3>
                  <p className="font-mono text-[11px] text-neutral-500 mt-0.5">
                    {sortedSkills.length} domaines &amp; technologies
                  </p>
                </div>
              </div>

              {/* Clean tier summary legend */}
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-neutral-500">
                {coreCount > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                    {coreCount} maîtrisé{coreCount > 1 ? 's' : ''}
                  </span>
                )}
                {activeCount > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--accent-2)]" />
                    {activeCount} en pratique
                  </span>
                )}
                {exploringCount > 0 && (
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-neutral-400" />
                    {exploringCount} en exploration
                  </span>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5">
              {sortedSkills.map((skill) => {
                const tier = getTier(skill.level);
                return (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="flex items-center justify-between gap-4 px-4 py-3.5 rounded-2xl bg-white/65 border border-neutral-900/[0.07] hover:border-neutral-900/[0.15] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-body text-sm font-semibold text-neutral-900 truncate">
                        {skill.name}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mt-0.5">
                        {skillTypeLabels[skill.category]}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`Niveau : ${tier.label}`}
                      >
                        {[1, 2, 3].map((step) => (
                          <span
                            key={step}
                            className={`w-2 h-2 rounded-full transition-colors ${
                              step <= tier.dots ? tier.dotColor : 'bg-neutral-900/10'
                            }`}
                          />
                        ))}
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full font-mono text-[10px] border ${tier.badgeClass}`}
                      >
                        {tier.label}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <p className="mt-6 pt-5 border-t border-neutral-900/[0.07] font-mono text-[11px] text-neutral-500 leading-relaxed">
              Échelle qualitative basée sur la pratique réelle en projets, formations et veille — volontairement sans pourcentages arbitraires.
            </p>
          </motion.div>
        </div>

        {/* Tool cloud */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.55 }}
          className="mt-14"
        >
          <p className="font-mono text-[11px] text-neutral-500 tracking-[0.2em] uppercase text-center mb-5">
            Écosystème &amp; outils complémentaires
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {toolCloud.map((tool) => (
              <span
                key={tool}
                className="glass-pill px-3.5 py-1.5 rounded-full text-xs font-mono text-neutral-700 hover:text-neutral-900 transition-colors cursor-default"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
