import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Brain } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="glass-surface rounded-[2rem] p-10 sm:p-14 text-center max-w-lg w-full">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="mb-6"
        >
          <div className="w-16 h-16 rounded-full glass-pill flex items-center justify-center mx-auto">
            <Brain className="w-8 h-8 text-neutral-900" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-display text-7xl font-bold gradient-text mb-3"
        >
          404
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="font-mono text-sm text-neutral-600 mb-8"
        >
          Cette page est introuvable dans le portfolio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        >
          <Link
            to="/"
            className="btn-neural inline-flex items-center gap-2 px-6 py-3 rounded-full"
          >
            <Home className="w-4 h-4" />
            Retour à l&apos;accueil
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
