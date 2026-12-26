import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, ExternalLink, X, ChevronLeft, ChevronRight, Sparkles, Award } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useModal } from '../hooks/useModal';
import { fadeInUp, staggerContainer, itemVariants } from '../utils/animations';
import type { CommunityActivity } from '../types';

const typeConfig: Record<CommunityActivity['type'], { label: string }> = {
  event: { label: 'Événement' },
  competition: { label: 'Compétition' },
  hackathon: { label: 'Hackathon' },
  volunteering: { label: 'Engagement' },
  club: { label: 'Club' },
  conference: { label: 'Conférence' },
};

const CommunityModal = ({ item, onClose }: { item: CommunityActivity; onClose: () => void }) => {
  useModal(true, onClose);
  const [imgIndex, setImgIndex] = useState(0);
  const gallery = item.gallery?.length ? item.gallery : [item.image];
  const type = typeConfig[item.type];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
    >
      <div className="absolute inset-0 bg-neutral-900/35 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-modal rounded-[2rem]"
      >
        <button
          onClick={onClose}
          aria-label="Fermer la fenêtre"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full glass-pill flex items-center justify-center text-neutral-700 hover:text-neutral-900 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative h-64 md:h-80 bg-neutral-100 overflow-hidden border-b border-neutral-900/[0.06]">
          <img
            src={gallery[imgIndex]}
            alt={item.title}
            loading="lazy"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/images/community/conference.svg';
            }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
          {gallery.length > 1 && (
            <>
              <button
                onClick={() => setImgIndex((i) => (i - 1 + gallery.length) % gallery.length)}
                aria-label="Image précédente"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass-pill flex items-center justify-center text-neutral-900 hover:bg-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setImgIndex((i) => (i + 1) % gallery.length)}
                aria-label="Image suivante"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass-pill flex items-center justify-center text-neutral-900 hover:bg-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    aria-label={`Image ${i + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      i === imgIndex ? 'w-6 bg-neutral-900' : 'w-2 bg-neutral-900/30'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-7 md:p-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="glass-pill px-3 py-1 rounded-full text-xs font-mono text-neutral-800">
              {type.label}
            </span>
            <span className="font-mono text-xs text-neutral-500">{item.period}</span>
          </div>
          <h2 className="font-display text-2xl md:text-4xl font-bold text-neutral-900 mb-2">
            {item.title}
          </h2>
          <p className="font-mono text-sm text-neutral-600 mb-6">
            {item.organization} · {item.role}
          </p>

          <div className="flex flex-wrap gap-5 mb-7 text-sm text-neutral-600">
            <span className="inline-flex items-center gap-2">
              <Calendar className="w-4 h-4 text-neutral-900" />
              {item.period}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-neutral-900" />
              {item.location}
            </span>
            {item.certificateDate && (
              <span className="inline-flex items-center gap-2">
                <Award className="w-4 h-4 text-neutral-900" />
                Certificat émis le {item.certificateDate}
              </span>
            )}
          </div>

          <p className="text-neutral-700 leading-relaxed mb-7">{item.description}</p>

          <div className="mb-8">
            <h4 className="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-4">
              Temps forts
            </h4>
            <ul className="flex flex-col gap-3">
              {item.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-neutral-700 text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neutral-900 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-5 border-t border-neutral-900/[0.08]">
            {item.sources?.length ? (
              item.sources.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 btn-glass px-4 py-2 rounded-full text-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> {src.label}
                </a>
              ))
            ) : item.link ? (
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 btn-glass px-4 py-2 rounded-full text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Voir la source
              </a>
            ) : null}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Community = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { communityActivities } = usePortfolioData();

  if (!communityActivities.length) return null;
  const selected = id ? communityActivities.find((c) => c.id === id) : null;

  return (
    <section id="community" className="py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap items-center gap-4 mb-6"
        >
          <motion.span variants={fadeInUp} className="section-tag">Chapitre 06</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-neutral-900">
            Vie associative
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px min-w-[60px] bg-gradient-to-r from-neutral-900/20 to-transparent"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-neutral-600 text-lg mb-14 max-w-3xl"
        >
          Au-delà du code, je grandis aussi par la communauté : événements tech, défis, partage et rencontres. Voici les moments qui façonnent mon parcours humain et professionnel.
        </motion.p>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neutral-900/25 via-neutral-900/10 to-transparent" />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-10"
          >
            {communityActivities.map((item, i) => {
              const type = typeConfig[item.type];
              const left = i % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className={`relative flex md:items-center ${left ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 -translate-x-1/2 rounded-full bg-accent-dot z-10" />
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${left ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                    <button
                      onClick={() => navigate(`/community/${item.id}`)}
                      className="w-full text-left glass-surface rounded-3xl overflow-hidden group"
                    >
                      <div className="relative h-44 overflow-hidden bg-neutral-100 border-b border-neutral-900/[0.06]">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = '/images/community/conference.svg';
                          }}
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-white/75 via-transparent to-transparent" />
                        <div className="absolute top-3 left-3">
                          <span className="glass-pill px-2.5 py-1 rounded-full text-[11px] font-mono text-neutral-800">
                            {type.label}
                          </span>
                        </div>
                        {item.featured && (
                          <div className="absolute top-3 right-3 glass-pill w-7 h-7 rounded-full flex items-center justify-center text-neutral-800">
                            <Sparkles className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <p className="font-mono text-xs text-neutral-500 mb-2">{item.period}</p>
                        <h3 className="font-display text-xl font-semibold text-neutral-900 mb-1">
                          {item.title}
                        </h3>
                        <p className="font-mono text-xs text-neutral-600 mb-3">{item.organization}</p>
                        <p className="text-neutral-600 text-sm leading-relaxed mb-4 line-clamp-3">
                          {item.description}
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-neutral-500 font-mono">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5" />
                            {item.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5" />
                            {item.role}
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <CommunityModal item={selected} onClose={() => navigate('/community')} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Community;
