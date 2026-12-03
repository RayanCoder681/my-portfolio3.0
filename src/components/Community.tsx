import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Users, ExternalLink, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { fadeInUp, staggerContainer, itemVariants } from '../utils/animations';
import type { CommunityActivity } from '../types';

const typeConfig: Record<CommunityActivity['type'], { label: string; color: string }> = {
  event: { label: 'Événement', color: 'text-neural-300 border-neural-300/40 bg-neural-300/10' },
  competition: { label: 'Compétition', color: 'text-plasma-400 border-plasma-400/40 bg-plasma-500/10' },
  hackathon: { label: 'Hackathon', color: 'text-violet-300 border-violet-400/40 bg-violet-400/10' },
  volunteering: { label: 'Engagement', color: 'text-green-300 border-green-400/40 bg-green-400/10' },
  club: { label: 'Club', color: 'text-blue-300 border-blue-400/40 bg-blue-400/10' },
  conference: { label: 'Conférence', color: 'text-amber-300 border-amber-400/40 bg-amber-400/10' },
};

const CommunityModal = ({ item, onClose }: { item: CommunityActivity; onClose: () => void }) => {
  const [imgIndex, setImgIndex] = useState(0);
  const gallery = item.gallery?.length ? item.gallery : [item.image];
  const type = typeConfig[item.type];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
      <div className="absolute inset-0 bg-void-950/90 backdrop-blur-xl" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto neural-card rounded-3xl bg-void-800 shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-void-900/70 text-void-100 hover:bg-void-600 hover:text-white transition-all">
          <X className="w-5 h-5" />
        </button>

        <div className="relative h-72 md:h-96 bg-void-900 overflow-hidden">
          <img src={gallery[imgIndex]} alt={item.title} loading="lazy" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/community/conference.svg'; }} className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 bg-gradient-to-t from-void-800 via-void-800/20 to-transparent" />
          {gallery.length > 1 && (
            <>
              <button onClick={() => setImgIndex((i) => (i - 1 + gallery.length) % gallery.length)} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-void-900/60 text-white hover:bg-void-700"><ChevronLeft className="w-5 h-5" /></button>
              <button onClick={() => setImgIndex((i) => (i + 1) % gallery.length)} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-void-900/60 text-white hover:bg-void-700"><ChevronRight className="w-5 h-5" /></button>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {gallery.map((_, i) => (
                  <button key={i} onClick={() => setImgIndex(i)} className={`w-2 h-2 rounded-full ${i === imgIndex ? 'bg-neural-300' : 'bg-white/30'}`} />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="p-8 md:p-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-mono border ${type.color}`}>{type.label}</span>
            <span className="font-mono text-xs text-void-300">{item.period}</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-2">{item.title}</h2>
          <p className="font-mono text-sm text-plasma-400 mb-6">{item.organization} · {item.role}</p>

          <div className="flex flex-wrap gap-6 mb-8 text-sm text-void-200">
            <span className="inline-flex items-center gap-2"><Calendar className="w-4 h-4 text-neural-300" />{item.period}</span>
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-neural-300" />{item.location}</span>
          </div>

          <p className="text-void-100 leading-relaxed mb-8">{item.description}</p>

          <div className="mb-8">
            <h4 className="font-mono text-[10px] text-neural-300 uppercase tracking-[0.2em] mb-4">Temps forts</h4>
            <ul className="flex flex-col gap-3">
              {item.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-3 text-void-100 text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-neural-300 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {item.link && (
            <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 btn-neural px-5 py-2.5 rounded font-mono text-sm">
              <ExternalLink className="w-4 h-4" /> Voir le lien
            </a>
          )}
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
    <section id="community" className="py-32 relative" ref={ref}>
      <div className="absolute left-0 top-1/3 w-80 h-80 rounded-full bg-plasma-500/5 blur-3xl pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div variants={staggerContainer} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="flex items-center gap-4 mb-6">
          <motion.span variants={fadeInUp} className="section-tag">Chapitre 06</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-white">Vie Associative</motion.h2>
          <motion.div variants={fadeInUp} className="flex-1 h-px bg-gradient-to-r from-neural-300/30 to-transparent" />
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="text-void-100 text-lg mb-14 max-w-3xl">
          Au-delà du code, je grandis aussi par la communauté : événements tech, défis, partage et rencontres. Voici les moments qui façonnent mon parcours humain et professionnel.
        </motion.p>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neural-300/40 via-plasma-500/20 to-transparent" />
          <motion.div variants={staggerContainer} initial="hidden" animate={inView ? 'visible' : 'hidden'} className="flex flex-col gap-10">
            {communityActivities.map((item, i) => {
              const type = typeConfig[item.type];
              const left = i % 2 === 0;
              return (
                <motion.div key={item.id} variants={itemVariants} className={`relative flex md:items-center ${left ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 -translate-x-1/2 rounded-full bg-void-800 border-2 border-neural-300 shadow-neural z-10" />
                  <div className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${left ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                    <button onClick={() => navigate(`/community/${item.id}`)} className="w-full text-left neural-card rounded-xl overflow-hidden group hover:border-neural-300/30 transition-all">
                      <div className="relative h-44 overflow-hidden">
                        <img src={item.image} alt={item.title} loading="lazy" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/community/conference.svg'; }} className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-void-800 to-transparent" />
                        <div className="absolute top-3 left-3">
                          <span className={`px-2 py-1 rounded text-xs font-mono border ${type.color}`}>{type.label}</span>
                        </div>
                        {item.featured && <div className="absolute top-3 right-3 text-plasma-400"><Sparkles className="w-4 h-4" /></div>}
                      </div>
                      <div className="p-6">
                        <p className="font-mono text-xs text-neural-400 mb-2">{item.period}</p>
                        <h3 className="font-display text-xl font-semibold text-white mb-1 group-hover:text-neural-300 transition-colors">{item.title}</h3>
                        <p className="font-mono text-xs text-plasma-400 mb-3">{item.organization}</p>
                        <p className="text-void-100 text-sm leading-relaxed mb-4 line-clamp-3">{item.description}</p>
                        <div className="flex flex-wrap gap-4 text-xs text-void-300 font-mono">
                          <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{item.location}</span>
                          <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" />{item.role}</span>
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

      <AnimatePresence>{selected && <CommunityModal item={selected} onClose={() => navigate('/community')} />}</AnimatePresence>
    </section>
  );
};

export default Community;
