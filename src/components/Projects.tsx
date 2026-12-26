import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  Github, ExternalLink, FileText, ArrowRight, TrendingUp, Cpu, Database, Eye, Brain, Zap, X, Globe, Code2,
} from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTrack } from '../context/TrackContext';
import { useModal } from '../hooks/useModal';
import type { Project } from '../types';
import { fadeInUp, staggerContainer, itemVariants } from '../utils/animations';

const categoryConfig: Record<string, { label: string; icon: React.ElementType }> = {
  'deep-learning': { label: 'Deep Learning', icon: Brain },
  nlp: { label: 'NLP', icon: Zap },
  'computer-vision': { label: 'Computer Vision', icon: Eye },
  mlops: { label: 'MLOps', icon: Cpu },
  'data-science': { label: 'Data Science', icon: Database },
  'reinforcement-learning': { label: 'Reinforcement Learning', icon: TrendingUp },
  'machine-learning': { label: 'Machine Learning', icon: Brain },
  'web-development': { label: 'Développement Web', icon: Globe },
};

const fallbackDots = Array.from({ length: 18 }, (_, i) => ({
  cx: ((i * 73) % 340) + 30,
  cy: ((i * 119) % 300) + 50,
  r: (i % 3) + 2,
}));

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const [hovered, setHovered] = useState(false);
  const config = categoryConfig[project.category] || { label: project.category, icon: Code2 };
  const CategoryIcon = config.icon;
  const navigate = useNavigate();

  return (
    <motion.div
      variants={itemVariants}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/project/${project.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigate(`/project/${project.id}`);
        }
      }}
      className="glass-surface rounded-3xl overflow-hidden flex flex-col group cursor-pointer text-left"
    >
      {/* Visual header */}
      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-white/70 to-neutral-200/60 border-b border-neutral-900/[0.06]">
        {project.image && (project.image.startsWith('/') || project.image.startsWith('http')) ? (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/images/placeholder-project.svg';
            }}
            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
          />
        ) : (
          <svg
            className="absolute inset-0 w-full h-full opacity-25"
            viewBox="0 0 400 160"
            xmlns="http://www.w3.org/2000/svg"
          >
            {Array.from({ length: 8 }, (_, i) => (
              <motion.circle
                key={i}
                cx={50 + i * 50 + (index % 3) * 15}
                cy={40 + (i % 3) * 40}
                r={3 + i * 2}
                fill="none"
                stroke="#334155"
                strokeWidth="0.6"
                animate={hovered ? { opacity: [0.3, 0.9, 0.3] } : {}}
                transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </svg>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-white/25" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="glass-pill inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono text-neutral-800">
            <CategoryIcon className="w-3 h-3" />
            {config.label}
          </span>
        </div>

        {/* Year */}
        <div className="absolute top-3 right-3 glass-pill px-2.5 py-0.5 rounded-full font-mono text-[11px] text-neutral-700">
          {project.year}
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute bottom-3 right-3">
            <span className="badge-featured inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              À la une
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className="font-display text-xl font-semibold text-neutral-900 mb-1">
          {project.title}
        </h3>
        <p className="font-mono text-xs text-neutral-500 mb-3">{project.subtitle}</p>
        <p className="text-neutral-600 text-sm leading-relaxed flex-1">{project.description}</p>

        {/* Metrics (only if present) */}
        {project.metrics.length > 0 && (
          <div className="grid grid-cols-3 gap-2 my-4 py-3.5 border-y border-neutral-900/[0.08]">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <div className="font-display font-bold text-neutral-900 text-sm">{metric.value}</div>
                <div className="font-mono text-[10px] text-neutral-500 mt-0.5 leading-tight">{metric.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Tech stack */}
        <div className={`flex flex-wrap gap-1.5 mb-4 ${project.metrics.length === 0 ? 'mt-5' : ''}`}>
          {project.technologies.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-full font-mono text-[11px] bg-white/75 text-neutral-700 border border-neutral-900/[0.08]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 5 && (
            <span className="px-2 py-0.5 rounded-full font-mono text-[11px] text-neutral-500">
              +{project.technologies.length - 5}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 pt-3 border-t border-neutral-900/[0.06]">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-neutral-600 hover:text-neutral-900 transition-colors font-mono text-xs"
            >
              <Github className="w-3.5 h-3.5" /> Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-neutral-600 hover:text-neutral-900 transition-colors font-mono text-xs"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Démo
            </a>
          )}
          {project.paper && (
            <a
              href={project.paper}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-neutral-600 hover:text-neutral-900 transition-colors font-mono text-xs"
            >
              <FileText className="w-3.5 h-3.5" /> Article
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }: { project: Project; onClose: () => void }) => {
  useModal(true, onClose);
  const config = categoryConfig[project.category] || { label: project.category, icon: Code2 };
  const CategoryIcon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
    >
      <div
        className="absolute inset-0 bg-neutral-900/35 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 18 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-modal rounded-[2rem]"
      >
        <button
          onClick={onClose}
          aria-label="Fermer la fenêtre"
          className="absolute top-4 right-4 w-9 h-9 rounded-full glass-pill flex items-center justify-center text-neutral-700 hover:text-neutral-900 transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Visual Header */}
          <div className="relative h-64 md:h-auto min-h-[280px] bg-gradient-to-br from-white/80 to-neutral-200/70 overflow-hidden border-b md:border-b-0 md:border-r border-neutral-900/[0.08]">
            {project.image && (project.image.startsWith('/') || project.image.startsWith('http')) ? (
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/images/placeholder-project.svg';
                }}
                className="absolute inset-0 w-full h-full object-cover opacity-85"
              />
            ) : (
              <svg className="absolute inset-0 w-full h-full opacity-35" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                {fallbackDots.map((dot, i) => (
                  <circle
                    key={i}
                    cx={dot.cx}
                    cy={dot.cy}
                    r={dot.r}
                    fill={i % 2 === 0 ? '#111827' : '#64748B'}
                  />
                ))}
              </svg>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/20 to-transparent" />
            <div className="absolute inset-0 flex items-end p-7">
              <span className="glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono text-neutral-900">
                <CategoryIcon className="w-3.5 h-3.5" />
                {config.label}
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="p-7 md:p-10">
            <div className="font-mono text-xs text-neutral-500 mb-2">
              {project.year} · {project.subtitle}
            </div>
            <h2 className="font-display text-3xl font-bold text-neutral-900 mb-5 tracking-tight">
              {project.title}
            </h2>

            <p className="text-neutral-700 leading-relaxed mb-7 whitespace-pre-line text-sm sm:text-base">
              {project.longDescription || project.description}
            </p>

            {project.metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-3 mb-7">
                {project.metrics.map((m) => (
                  <div key={m.label} className="p-3 bg-white/70 rounded-2xl border border-neutral-900/[0.08] text-center">
                    <div className="font-display font-bold text-base text-neutral-900">{m.value}</div>
                    <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-tight mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="mb-7">
              <h4 className="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-3">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full text-xs font-mono bg-white/80 text-neutral-800 border border-neutral-900/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-neutral-900/[0.08]">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neural px-5 py-2.5 rounded-full inline-flex items-center gap-2 text-xs"
                >
                  <Github className="w-4 h-4" />
                  Dépôt GitHub
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass px-5 py-2.5 rounded-full inline-flex items-center gap-2 text-xs"
                >
                  <ExternalLink className="w-4 h-4" />
                  Démo en ligne
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { projects } = usePortfolioData();
  const { track } = useTrack();

  useEffect(() => {
    setActiveFilter('all');
  }, [track]);

  const availableCategories = ['all', ...Array.from(new Set(projects.map((p) => p.category)))];
  const selectedProject = id ? projects.find((p) => p.id === id) : null;

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap items-center gap-4 mb-8"
        >
          <motion.span variants={fadeInUp} className="section-tag">Chapitre 03</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-neutral-900">
            Projets
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px min-w-[60px] bg-gradient-to-r from-neutral-900/20 to-transparent"
          />
        </motion.div>

        {/* Dynamic filters (only categories that have projects) */}
        {availableCategories.length > 2 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 }}
            className="flex flex-wrap gap-2 mb-12"
          >
            {availableCategories.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-4 py-1.5 rounded-full font-mono text-xs border transition-all ${
                    active
                      ? 'bg-neutral-900 border-neutral-900 text-white shadow-sm'
                      : 'glass-pill border-neutral-900/[0.08] text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {cat === 'all' ? 'Tous les projets' : categoryConfig[cat]?.label || cat}
                  {cat !== 'all' && (
                    <span className={`ml-1.5 ${active ? 'text-white/70' : 'text-neutral-400'}`}>
                      ({projects.filter((p) => p.category === cat).length})
                    </span>
                  )}
                </button>
              );
            })}
          </motion.div>
        )}

        {/* Project grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${track}-${activeFilter}`}
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View more */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/RayanCoder681"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-glass px-6 py-3 rounded-full group"
          >
            <Github className="w-4 h-4" />
            <span>Voir tous mes projets sur GitHub</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => navigate('/projects')}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
