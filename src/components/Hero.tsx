import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, ExternalLink, Terminal, RefreshCw } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { staggerContainer, fadeInUp } from '../utils/animations';
import { useTrack } from '../context/TrackContext';
import HeroShowcase from './HeroShowcase';

const aiRoles = [
  'Étudiant Ingénieur IA',
  'Machine Learning from Scratch',
  'Passionné de Data Science',
  'Apprenant rigoureux & curieux',
];

const webRoles = [
  'Développeur Web Full-Stack',
  'React & TypeScript Builder',
  'Interfaces claires & rapides',
  'HonoJS & PostgreSQL',
];

const Hero = () => {
  const { track, setTrack } = useTrack();
  const isWeb = track === 'web';
  const roles = isWeb ? webRoles : aiRoles;
  const { personalInfo, stats } = usePortfolioData();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    setRoleIndex(0);
    setDisplayText('');
    setIsDeleting(false);
  }, [track]);

  useEffect(() => {
    const current = roles[roleIndex % roles.length];

    if (!isDeleting && displayText === current) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const speed = isDeleting ? 35 : 62;
      timeoutRef.current = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timeoutRef.current);
  }, [displayText, isDeleting, roleIndex, roles]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const statsGridClass =
    stats.length === 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4';

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Subtle architectural light halos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.5, 0.35] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] rounded-full bg-white/80 dark:bg-slate-400/10 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.16, 1], opacity: [0.22, 0.35, 0.22] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-emerald-100/50 dark:bg-teal-500/15 blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">
          {/* Left: Editorial intro */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Status & track pill */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3">
              <div className="glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-mono text-xs text-neutral-800">Ouvert aux opportunités</span>
              </div>

              <div className="glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full">
                <span className="font-mono text-[11px] text-neutral-500 tracking-wide">
                  Portfolio · {isWeb ? 'Parcours Web' : 'Parcours IA'}
                </span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.div variants={fadeInUp}>
              <p className="font-mono text-neutral-500 text-xs tracking-[0.22em] mb-3 uppercase">
                Bonjour, je suis
              </p>
              <h1
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.02] tracking-tight text-neutral-900"
                data-text={personalInfo.name}
              >
                {personalInfo.name.split(' ').map((word, i) => (
                  <span key={i} className={i === 1 ? 'gradient-text' : ''}>
                    {word}
                    {i === 0 && ' '}
                  </span>
                ))}
              </h1>
            </motion.div>

            {/* Dynamic role */}
            <motion.div variants={fadeInUp} className="flex items-center gap-2.5 h-8">
              <Terminal className="w-4 h-4 text-accent shrink-0" />
              <span className="font-mono text-neutral-800 text-base sm:text-lg">
                {displayText}
                <span className="terminal-cursor" />
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              variants={fadeInUp}
              className="text-neutral-600 leading-relaxed text-lg max-w-xl font-body"
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={fadeInUp} className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-neural px-6 py-3 rounded-full flex items-center gap-2 group"
              >
                <span>Explorer mes projets</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <button
                onClick={() => setTrack(isWeb ? 'ai' : 'web')}
                className="btn-glass flex items-center gap-2 px-5 py-3 rounded-full group"
              >
                <RefreshCw className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-500" />
                {isWeb ? 'Voir parcours IA' : 'Voir parcours Web'}
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeInUp} className="flex items-center gap-5 pt-1">
              {[
                { icon: Github, href: personalInfo.github, label: 'GitHub' },
                { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-500 hover:text-neutral-900 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-mono text-xs">{label}</span>
                </a>
              ))}
            </motion.div>

            {/* Stats row */}
            <motion.div
              variants={fadeInUp}
              className={`grid ${statsGridClass} gap-3 mt-2 pt-6 border-t border-neutral-900/10`}
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-surface rounded-2xl px-4 py-3 flex flex-col"
                >
                  <span className="font-display font-bold text-2xl text-neutral-900">
                    {stat.value}
                    <span className="text-neutral-500">{stat.suffix}</span>
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500 mt-0.5 leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Minimalist Liquid Glass interactive showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
            className="relative"
          >
            {/* Soft back aura for refraction depth */}
            <div className="absolute -inset-6 bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.95),transparent_58%),radial-gradient(circle_at_78%_76%,rgba(15,118,110,0.14),transparent_55%),radial-gradient(circle_at_22%_82%,rgba(37,99,235,0.08),transparent_50%)] dark:bg-[radial-gradient(circle_at_28%_22%,rgba(148,163,184,0.14),transparent_58%),radial-gradient(circle_at_78%_76%,rgba(110,231,183,0.14),transparent_55%),radial-gradient(circle_at_22%_82%,rgba(147,197,253,0.10),transparent_50%)] rounded-[2rem] blur-2xl pointer-events-none" />

            <HeroShowcase />

            {/* Floating glass capsules */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2 absolute -top-4 -right-3 px-4 py-2 rounded-full glass-pill font-mono text-xs text-neutral-800"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-dot" />
              Apprentissage continu
            </motion.div>

            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="hidden sm:flex items-center gap-2 absolute -bottom-4 -left-3 px-4 py-2 rounded-full glass-pill font-mono text-xs text-neutral-800"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-2-dot" />
              Curiosité &amp; rigueur
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        aria-label="Défiler vers la section À propos"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-neutral-500 hover:text-neutral-900 transition-colors"
      >
        <span className="font-mono text-[11px] tracking-widest uppercase">Découvrir</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default Hero;
