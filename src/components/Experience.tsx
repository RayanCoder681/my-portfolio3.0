import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MapPin, Briefcase, ChevronRight } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTrack } from '../context/TrackContext';
import { fadeInUp, staggerContainer } from '../utils/animations';

const typeLabels: Record<string, string> = {
  'full-time': 'Temps plein',
  contract: 'Mission',
  internship: 'Stage',
  research: 'Apprentissage / Recherche',
};

const Experience = () => {
  const [activeExp, setActiveExp] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { experiences } = usePortfolioData();
  const { track } = useTrack();

  useEffect(() => {
    setActiveExp(0);
  }, [track]);

  const safeIndex = activeExp < experiences.length ? activeExp : 0;
  const current = experiences[safeIndex];

  if (!current) return null;

  return (
    <section id="experience" className="py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap items-center gap-4 mb-6"
        >
          <motion.span variants={fadeInUp} className="section-tag">Chapitre 04</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-neutral-900">
            Expérience
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px min-w-[60px] bg-gradient-to-r from-neutral-900/20 to-transparent"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.12 }}
          className="text-neutral-600 text-lg mb-14 max-w-3xl"
        >
          Chaque étape de mon parcours est un chapitre : j&apos;apprends, je construis, je teste, puis je partage. Cette timeline raconte comment je progresse, projet après projet.
        </motion.p>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Timeline sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="relative flex flex-col gap-3">
              {/* Vertical line */}
              <div className="absolute left-3.5 top-4 bottom-4 w-px bg-neutral-900/12" />

              {experiences.map((exp, i) => {
                const active = safeIndex === i;
                return (
                  <button
                    key={exp.id}
                    onClick={() => setActiveExp(i)}
                    className={`relative w-full text-left pl-10 pr-4 py-4 rounded-2xl transition-all ${
                      active
                        ? 'glass-surface border-neutral-900/20 bg-white/85'
                        : 'hover:bg-white/55 border border-transparent'
                    }`}
                  >
                    {/* Timeline dot */}
                    <div
                      className={`absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 transition-all ${
                        active
                          ? 'bg-accent-dot border-transparent'
                          : 'bg-white border-neutral-300'
                      }`}
                    />

                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display font-semibold text-neutral-900 text-sm">
                          {exp.company}
                        </p>
                        <p className="text-neutral-600 text-xs mt-0.5">{exp.role}</p>
                      </div>
                      {active && (
                        <ChevronRight className="w-4 h-4 text-neutral-900 shrink-0 mt-0.5" />
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-2.5">
                      <span className="font-mono text-[11px] text-neutral-500">{exp.period}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono border border-neutral-900/10 bg-white/70 text-neutral-700">
                        {typeLabels[exp.type] || exp.type}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Detail panel */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${track}-${current.id}`}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="glass-surface rounded-3xl p-7 sm:p-8 h-full"
              >
                {/* Header */}
                <div className="mb-6">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <h3 className="font-display text-2xl font-bold text-neutral-900">
                      {current.role}
                    </h3>
                    <span className="glass-pill px-3 py-1 rounded-full text-[11px] font-mono text-neutral-700 shrink-0">
                      {typeLabels[current.type] || current.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <Briefcase className="w-4 h-4 text-neutral-700" />
                    <span className="font-display font-semibold text-neutral-800">
                      {current.company}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-500">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {current.location}
                    </div>
                    <span className="font-mono text-xs">{current.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-neutral-700 leading-relaxed mb-6">{current.description}</p>

                {/* Achievements */}
                <div className="mb-7">
                  <p className="font-mono text-[10px] text-neutral-500 tracking-[0.2em] uppercase mb-4">
                    Étapes clés
                  </p>
                  <ul className="flex flex-col gap-3">
                    {current.achievements.map((achievement, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="flex items-start gap-3"
                      >
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                        <span className="text-neutral-700 text-sm leading-relaxed">{achievement}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Tech stack */}
                <div>
                  <p className="font-mono text-[10px] text-neutral-500 tracking-[0.2em] uppercase mb-3">
                    Outils &amp; compétences
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {current.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full font-mono text-xs bg-white/75 text-neutral-800 border border-neutral-900/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
