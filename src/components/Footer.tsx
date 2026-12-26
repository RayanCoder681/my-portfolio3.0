import { motion } from 'framer-motion';
import { Brain, ArrowUp } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';

const Footer = () => {
  const { personalInfo } = usePortfolioData();
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="border-t border-neutral-900/[0.08] bg-white/45 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full border border-neutral-900/10 flex items-center justify-center bg-white/80">
              <Brain className="w-4 h-4 text-neutral-900" />
            </div>
            <span className="font-mono text-sm text-neutral-600">
              <span className="text-neutral-900 font-medium">{personalInfo.name}</span>
              <span className="mx-2 text-neutral-300">·</span>
              {personalInfo.title}
            </span>
          </div>

          {/* Right: Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-glass flex items-center gap-2 px-4 py-2 rounded-full text-xs"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Haut de page
          </motion.button>
        </div>

        <div className="mt-6 pt-6 border-t border-neutral-900/[0.07] text-center">
          <p className="font-mono text-xs text-neutral-500">
            © {new Date().getFullYear()} {personalInfo.name} · Conçu avec React, TypeScript &amp; Tailwind.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
