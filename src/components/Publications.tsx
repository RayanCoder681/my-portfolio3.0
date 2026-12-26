import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Quote, BookOpen, Award, X, FileText, Users, MapPin } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useModal } from '../hooks/useModal';
import { useTheme } from '../context/ThemeContext';
import { fadeInUp, staggerContainer, itemVariants } from '../utils/animations';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight, oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import ReactMarkdown from 'react-markdown';
import type { Publication } from '../types';

const typeConfig: Record<string, { label: string }> = {
  journal: { label: 'Journal' },
  conference: { label: 'Conférence' },
  preprint: { label: 'Preprint' },
  workshop: { label: 'Atelier' },
  article: { label: 'Article' },
};

const PublicationModal = ({ pub, onClose }: { pub: Publication; onClose: () => void }) => {
  useModal(true, onClose);
  const { isDark } = useTheme();
  const typeStyle = typeConfig[pub.type] || typeConfig.article;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={pub.title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
    >
      <div
        className="absolute inset-0 bg-neutral-900/35 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-modal rounded-[2rem] p-7 sm:p-10 md:p-14"
      >
        <button
          onClick={onClose}
          aria-label="Fermer l'article"
          className="absolute top-5 right-5 w-9 h-9 rounded-full glass-pill flex items-center justify-center text-neutral-700 hover:text-neutral-900 transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-7 flex flex-wrap items-center gap-3 pr-10">
          <span className="glass-pill px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase text-neutral-800">
            {typeStyle.label}
          </span>
          {pub.citations !== undefined && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border border-neutral-900/10 text-neutral-600">
              <Quote className="w-3 h-3" />
              {pub.citations} Citations
            </span>
          )}
          <span className="text-neutral-500 font-mono text-xs ml-auto">{pub.year}</span>
        </div>

        <h2 className="font-display text-3xl md:text-4xl font-bold text-neutral-900 mb-7 leading-[1.15] tracking-tight">
          {pub.title}
        </h2>

        <div className="flex flex-wrap items-center gap-y-4 gap-x-8 mb-9 pb-7 border-b border-neutral-900/[0.08]">
          <div className="flex items-start gap-3 text-neutral-600">
            <Users className="w-4 h-4 mt-0.5 text-neutral-900 shrink-0" />
            <div className="text-sm">
              <span className="text-neutral-500 block uppercase font-mono text-[10px] tracking-widest mb-1">Auteurs</span>
              <p>
                {pub.authors.map((author, ai) => (
                  <span key={author}>
                    <span className={author === 'Rayan Diatsa' ? 'text-neutral-900 font-semibold' : ''}>
                      {author}
                    </span>
                    {ai < pub.authors.length - 1 && ', '}
                  </span>
                ))}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 text-neutral-600">
            <MapPin className="w-4 h-4 mt-0.5 text-neutral-900 shrink-0" />
            <div className="text-sm">
              <span className="text-neutral-500 block uppercase font-mono text-[10px] tracking-widest mb-1">Support</span>
              <p className="font-medium text-neutral-900">{pub.venue}</p>
            </div>
          </div>
        </div>

        <div className="mb-10 bg-white/65 rounded-2xl p-6 border border-neutral-900/[0.07]">
          <h4 className="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-3">Résumé</h4>
          <p className="text-neutral-700 text-base leading-relaxed italic">
            &laquo; {pub.abstract} &raquo;
          </p>
        </div>

        {pub.content && (
          <div className="mb-10">
            <h4 className="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-5">
              Article complet
            </h4>
            <div className={`prose max-w-none ${isDark ? 'prose-invert' : ''}`}>
              <ReactMarkdown
                components={{
                  code({ inline, className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(className || '');
                    return !inline && match ? (
                      <div className="rounded-2xl overflow-hidden my-6 border border-neutral-900/10 bg-[#FAFAFA] dark:bg-[#101319] shadow-sm not-prose">
                        <div className="bg-white/90 dark:bg-white/[0.04] px-4 py-2 border-b border-neutral-900/[0.08] flex justify-between items-center">
                          <span className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">
                            {match[1]}
                          </span>
                          <div className="flex gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-white/20" />
                            <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-white/20" />
                            <div className="w-2 h-2 rounded-full bg-neutral-300 dark:bg-white/20" />
                          </div>
                        </div>
                        <SyntaxHighlighter
                          style={(isDark ? oneDark : oneLight) as any}
                          language={match[1]}
                          PreTag="div"
                          customStyle={{
                            margin: 0,
                            padding: '1.25rem',
                            backgroundColor: isDark ? '#101319' : '#FAFAFA',
                            fontSize: '0.86rem',
                            lineHeight: '1.65',
                          }}
                          {...props}
                        >
                          {String(children).replace(/\n$/, '')}
                        </SyntaxHighlighter>
                      </div>
                    ) : (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {pub.content}
              </ReactMarkdown>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-8">
          {pub.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full font-mono text-xs bg-white/80 text-neutral-700 border border-neutral-900/[0.08]"
            >
              {tag}
            </span>
          ))}
        </div>

        {(pub.arxiv || pub.doi) && (
          <div className="flex items-center gap-4 pt-6 border-t border-neutral-900/[0.08]">
            {pub.arxiv && (
              <a
                href={pub.arxiv}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass px-4 py-2 rounded-full inline-flex items-center gap-2 text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                arXiv
              </a>
            )}
            {pub.doi && (
              <a
                href={`https://doi.org/${pub.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass px-4 py-2 rounded-full inline-flex items-center gap-2 text-xs"
              >
                <FileText className="w-3.5 h-3.5" />
                DOI
              </a>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

const Publications = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { publications } = usePortfolioData();

  if (!publications.length) return null;

  const selectedPub = id ? publications.find((p) => p.id === id) : null;

  return (
    <section id="publications" className="py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap items-center gap-4 mb-12"
        >
          <motion.span variants={fadeInUp} className="section-tag">Chapitre 05</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-neutral-900">
            Publications &amp; articles
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px min-w-[60px] bg-gradient-to-r from-neutral-900/20 to-transparent"
          />
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="flex flex-wrap gap-4 mb-12"
        >
          {[
            { icon: BookOpen, label: 'Articles publiés', value: `${publications.length}` },
            { icon: Award, label: 'Thèmes clés', value: 'ML · Data · Bonnes pratiques' },
            { icon: Quote, label: 'Approche', value: 'Apprendre & partager' },
          ].map((stat) => (
            <div key={stat.label} className="flex items-center gap-3 px-5 py-3 glass-surface rounded-2xl">
              <stat.icon className="w-4 h-4 text-neutral-900" />
              <div>
                <div className="font-display font-bold text-neutral-900 text-sm">{stat.value}</div>
                <div className="font-mono text-[11px] text-neutral-500">{stat.label}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Publications list */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col gap-5"
        >
          {publications.map((pub, i) => {
            const typeStyle = typeConfig[pub.type] || typeConfig.article;

            return (
              <motion.div
                key={pub.id}
                variants={itemVariants}
                onClick={() => navigate(`/publications/${pub.id}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    navigate(`/publications/${pub.id}`);
                  }
                }}
                className="glass-surface rounded-3xl p-6 sm:p-7 group cursor-pointer"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  <div className="shrink-0 font-mono text-2xl sm:text-3xl font-bold text-neutral-300 group-hover:text-neutral-500 transition-colors">
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                      <h3 className="font-display font-semibold text-neutral-900 text-lg leading-snug">
                        {pub.title}
                      </h3>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="glass-pill px-2.5 py-0.5 rounded-full text-[11px] font-mono text-neutral-700">
                          {typeStyle.label}
                        </span>
                        {pub.citations !== undefined && (
                          <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono border border-neutral-900/10 text-neutral-500">
                            <Quote className="w-3 h-3" />
                            {pub.citations}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-neutral-500 text-sm mb-1">
                      {pub.authors.map((author, ai) => (
                        <span key={author}>
                          <span className={author === 'Rayan Diatsa' ? 'text-neutral-900 font-medium' : ''}>
                            {author}
                          </span>
                          {ai < pub.authors.length - 1 && ', '}
                        </span>
                      ))}
                    </p>

                    <div className="flex items-center gap-2 mb-3">
                      <span className="font-mono text-xs text-neutral-700">{pub.venue}</span>
                      <span className="font-mono text-xs text-neutral-400">· {pub.year}</span>
                    </div>

                    <p className="text-neutral-600 text-sm leading-relaxed mb-4 line-clamp-2">
                      {pub.abstract}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {pub.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full font-mono text-[11px] bg-white/75 text-neutral-700 border border-neutral-900/[0.08]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedPub && (
          <PublicationModal
            pub={selectedPub}
            onClose={() => navigate('/publications')}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Publications;
