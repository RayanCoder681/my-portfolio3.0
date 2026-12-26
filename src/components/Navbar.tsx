import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Brain, Github, Linkedin, FileText, Sun, Moon } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTrack } from '../context/TrackContext';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { label: 'Parcours', href: '/about' },
  { label: 'Outils', href: '/skills' },
  { label: 'Projets', href: '/projects' },
  { label: 'Expérience', href: '/experience' },
  { label: 'Articles', href: '/publications' },
  { label: 'Communauté', href: '/community' },
  { label: 'Certifs', href: '/certifications' },
  { label: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const navigate = useNavigate();
  const { personalInfo } = usePortfolioData();
  const { track, setTrack } = useTrack();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems.map((item) => item.href.replace('/', '')).filter(Boolean);

      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(`/${section}`);
          return;
        }
      }
      setActiveSection('');
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    navigate(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6"
      >
        <div
          className={`max-w-7xl mx-auto rounded-full px-4 sm:px-5 transition-all duration-300 ${
            scrolled
              ? 'glass-pill shadow-[0_14px_40px_rgba(17,24,39,0.09),inset_0_1px_0_rgba(255,255,255,0.95)]'
              : 'glass-pill bg-white/40'
          }`}
        >
          <div className="flex items-center justify-between h-14 gap-3">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group shrink-0">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.04 }}
                transition={{ duration: 0.22 }}
                className="w-8 h-8 rounded-full border border-neutral-900/10 flex items-center justify-center bg-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,1)] group-hover:border-neutral-900/25"
              >
                <Brain className="w-4 h-4 text-neutral-900" />
              </motion.div>
              <span className="font-display text-[15px] font-semibold text-neutral-900 tracking-tight">
                Rayan<span className="text-neutral-400">.</span><span className="text-neutral-600">Diatsa</span>
              </span>
            </Link>

            {/* Desktop nav (xl+ to avoid crowding on tablets/small laptops) */}
            <div className="hidden xl:flex items-center gap-1 rounded-full bg-neutral-900/[0.035] p-1 border border-neutral-900/[0.05]">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.href)}
                  className={`nav-link ${activeSection === item.href ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Track switcher + Theme + CV */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <div
                className="flex items-center rounded-full p-0.5 bg-neutral-900/[0.05] border border-neutral-900/[0.07]"
                role="group"
                aria-label="Choisir le parcours"
              >
                {(['ai', 'web'] as const).map((mode) => {
                  const active = track === mode;
                  return (
                    <button
                      key={mode}
                      onClick={() => setTrack(mode)}
                      className={`px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all ${
                        active
                          ? 'bg-white text-neutral-900 shadow-[0_2px_8px_rgba(17,24,39,0.08),inset_0_1px_0_rgba(255,255,255,1)]'
                          : 'text-neutral-500 hover:text-neutral-900'
                      }`}
                    >
                      {mode === 'ai' ? 'IA' : 'Web'}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? 'Passer au thème clair' : 'Passer au thème sombre'}
                title={isDark ? 'Thème clair' : 'Thème sombre'}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full glass-pill text-neutral-700 hover:text-neutral-900 transition-colors"
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>

              <a
                href="/pdf/rayan-diatsa-cv.pdf"
                download="rayan-diatsa-cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neural px-4 py-1.5 text-[11px] rounded-full flex items-center gap-1.5 whitespace-nowrap"
              >
                <FileText className="w-3.5 h-3.5" />
                CV
              </a>
            </div>

            {/* Mobile/tablet burger */}
            <button
              className="xl:hidden w-9 h-9 rounded-full flex items-center justify-center bg-white/70 border border-neutral-900/10 text-neutral-900 hover:bg-white transition-colors"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile / tablet backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-neutral-900/20 backdrop-blur-sm xl:hidden"
          />
        )}
      </AnimatePresence>

      {/* Mobile / tablet glass drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-y-3 right-3 w-[min(19rem,calc(100vw-1.5rem))] z-50 glass-modal rounded-3xl flex flex-col justify-between p-6 xl:hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-900/10">
                <span className="font-display font-semibold text-neutral-900">Navigation</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Fermer le menu"
                  className="w-8 h-8 rounded-full flex items-center justify-center bg-neutral-900/5 text-neutral-700 hover:bg-neutral-900/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-1.5">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.035 }}
                    onClick={() => handleNavClick(item.href)}
                    className={`text-left px-4 py-2.5 rounded-2xl font-display text-base transition-all ${
                      activeSection === item.href
                        ? 'bg-neutral-900 text-white shadow-sm'
                        : 'text-neutral-700 hover:bg-white/80 hover:text-neutral-900'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-neutral-900/10 flex flex-col gap-4">
              <div className="flex items-center rounded-full p-1 bg-neutral-900/[0.05] border border-neutral-900/[0.07]">
                {(['ai', 'web'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setTrack(mode)}
                    className={`flex-1 py-1.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all ${
                      track === mode ? 'bg-white text-neutral-900 shadow-sm' : 'text-neutral-500'
                    }`}
                  >
                    {mode === 'ai' ? 'Parcours IA' : 'Parcours Web'}
                  </button>
                ))}
              </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? 'Passer au thème clair' : 'Passer au thème sombre'}
                  title={isDark ? 'Thème clair' : 'Thème sombre'}
                  className="w-9 h-9 rounded-full flex items-center justify-center glass-pill text-neutral-700 hover:text-neutral-900 transition-colors"
                >
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>

              <a
                href="/pdf/rayan-diatsa-cv.pdf"
                download="rayan-diatsa-cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-neural px-4 py-2.5 text-xs rounded-full flex items-center justify-center gap-2"
              >
                <FileText className="w-3.5 h-3.5" />
                Télécharger le CV
              </a>

              <div className="flex items-center justify-center gap-4">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full flex items-center justify-center glass-pill text-neutral-700 hover:text-neutral-900"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full flex items-center justify-center glass-pill text-neutral-700 hover:text-neutral-900"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
