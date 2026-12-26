import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useParams, useNavigate } from 'react-router-dom';
import { Award, BadgeCheck, Calendar, Clock, ExternalLink, FileText, FolderOpen, X } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTrack } from '../context/TrackContext';
import { useModal } from '../hooks/useModal';
import { CERTIFICATIONS_DRIVE_URL } from '../data/index';
import { fadeInUp, staggerContainer, itemVariants } from '../utils/animations';
import type { Certification } from '../types';

const categoryLabels: Record<NonNullable<Certification['category']>, string> = {
  formation: 'Formation',
  competition: 'Compétition',
  participation: 'Participation',
  certification: 'Certification',
};

const filterLabels: Record<string, string> = {
  all: 'Tous',
  formation: 'Formations',
  competition: 'Compétitions',
  participation: 'Participations',
  certification: 'Certifications',
};

// Accepte 'YYYY', 'YYYY-MM' et 'YYYY-MM-DD' : la précision affichée suit celle de la donnée.
const formatDate = (value: string) => {
  const [year, month, day] = value.split('-');
  if (!month) return year;

  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long' };
  if (day) options.day = 'numeric';

  return new Date(Number(year), Number(month) - 1, day ? Number(day) : 1)
    .toLocaleDateString('fr-FR', options);
};

const CertificationModal = ({ cert, onClose }: { cert: Certification; onClose: () => void }) => {
  useModal(true, onClose);
  const badgeLabel = cert.category ? categoryLabels[cert.category] : 'Attestation';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
    >
      <div className="absolute inset-0 bg-neutral-900/35 backdrop-blur-md" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 20 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-modal rounded-[2rem] p-7 sm:p-10 md:p-14"
      >
        <button
          onClick={onClose}
          aria-label="Fermer la fenêtre"
          className="absolute top-5 right-5 w-9 h-9 rounded-full glass-pill flex items-center justify-center text-neutral-700 hover:text-neutral-900 transition-colors z-10"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-7 flex flex-wrap items-center gap-3 pr-10">
          <span className="glass-pill inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase text-neutral-800">
            <BadgeCheck className="w-3.5 h-3.5 text-accent" />
            {badgeLabel}
          </span>
          <span className="text-neutral-500 font-mono text-xs ml-auto">
            {formatDate(cert.issueDate)}
          </span>
        </div>

        <h2 className="font-display text-3xl md:text-4xl font-bold text-neutral-900 mb-3 leading-[1.15] tracking-tight">
          {cert.title}
        </h2>
        <p className="font-mono text-sm text-neutral-600 mb-8">
          {cert.issuer}
          {cert.platform && cert.platform !== cert.issuer ? ` · ${cert.platform}` : ''}
        </p>

        <div className="flex flex-wrap items-start gap-y-4 gap-x-8 mb-9 pb-7 border-b border-neutral-900/[0.08]">
          <div className="flex items-start gap-3 text-neutral-600">
            <Calendar className="w-4 h-4 mt-0.5 text-neutral-900 shrink-0" />
            <div className="text-sm">
              <span className="text-neutral-500 block font-mono uppercase text-[10px] tracking-widest mb-1">
                Date
              </span>
              <p className="font-medium text-neutral-900">{formatDate(cert.issueDate)}</p>
            </div>
          </div>

          {cert.duration && (
            <div className="flex items-start gap-3 text-neutral-600">
              <Clock className="w-4 h-4 mt-0.5 text-neutral-900 shrink-0" />
              <div className="text-sm">
                <span className="text-neutral-500 block font-mono uppercase text-[10px] tracking-widest mb-1">
                  Durée
                </span>
                <p className="font-medium text-neutral-900">{cert.duration}</p>
              </div>
            </div>
          )}

          {cert.module && (
            <div className="flex items-start gap-3 text-neutral-600">
              <Award className="w-4 h-4 mt-0.5 text-neutral-900 shrink-0" />
              <div className="text-sm">
                <span className="text-neutral-500 block font-mono uppercase text-[10px] tracking-widest mb-1">
                  Parcours
                </span>
                <p className="font-medium text-neutral-900">{cert.module}</p>
              </div>
            </div>
          )}

          {cert.instructors?.length ? (
            <div className="flex items-start gap-3 text-neutral-600">
              <BadgeCheck className="w-4 h-4 mt-0.5 text-neutral-900 shrink-0" />
              <div className="text-sm">
                <span className="text-neutral-500 block font-mono uppercase text-[10px] tracking-widest mb-1">
                  Formateurs
                </span>
                <p className="font-medium text-neutral-900">{cert.instructors.join(', ')}</p>
              </div>
            </div>
          ) : null}

          {cert.expiryDate && (
            <div className="flex items-start gap-3 text-neutral-600">
              <Calendar className="w-4 h-4 mt-0.5 text-neutral-900 shrink-0" />
              <div className="text-sm">
                <span className="text-neutral-500 block font-mono uppercase text-[10px] tracking-widest mb-1">
                  Valide jusqu&apos;au
                </span>
                <p className="font-medium text-neutral-900">{formatDate(cert.expiryDate)}</p>
              </div>
            </div>
          )}

          {cert.credentialId && (
            <div className="flex items-start gap-3 text-neutral-600">
              <BadgeCheck className="w-4 h-4 mt-0.5 text-neutral-900 shrink-0" />
              <div className="text-sm">
                <span className="text-neutral-500 block font-mono uppercase text-[10px] tracking-widest mb-1">
                  Identifiant
                </span>
                <p className="font-mono text-xs sm:text-sm text-neutral-900 break-all">
                  {cert.credentialId}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="mb-9 bg-white/65 rounded-2xl p-6 border border-neutral-900/[0.07]">
          <h4 className="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-3">
            À propos
          </h4>
          <p className="text-neutral-700 text-base leading-relaxed">{cert.description}</p>
        </div>

        {cert.document && (
          <div className="mb-9">
            <h4 className="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em] mb-4">
              Aperçu du document
            </h4>
            <div className="rounded-2xl overflow-hidden border border-neutral-900/10 bg-white">
              {cert.document.type === 'pdf' ? (
                <iframe
                  src={cert.document.url}
                  title={`Certificat — ${cert.title}`}
                  className="w-full h-[58vh]"
                />
              ) : (
                <img
                  src={cert.document.url}
                  alt={`Certificat — ${cert.title}`}
                  loading="lazy"
                  className="w-full object-contain"
                />
              )}
            </div>
          </div>
        )}

        {cert.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-9">
            {cert.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full font-mono text-xs bg-white/80 text-neutral-700 border border-neutral-900/[0.08]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-neutral-900/[0.08]">
          {cert.document && (
            <a
              href={cert.document.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neural px-5 py-2.5 rounded-full inline-flex items-center gap-2 text-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              Ouvrir le document
            </a>
          )}
          {cert.sources?.length ? (
            cert.sources.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass px-4 py-2.5 rounded-full inline-flex items-center gap-2 text-xs"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {src.label}
              </a>
            ))
          ) : cert.credentialUrl ? (
            <a
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass px-4 py-2.5 rounded-full inline-flex items-center gap-2 text-xs"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Voir la source
            </a>
          ) : null}
        </div>
      </motion.div>
    </motion.div>
  );
};

const Certifications = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { certifications } = usePortfolioData();
  const { track } = useTrack();

  useEffect(() => {
    setActiveFilter('all');
  }, [track]);

  const hasItems = certifications.length > 0;
  const sorted = [...certifications].sort((a, b) => b.issueDate.localeCompare(a.issueDate));
  const availableFilters = [
    'all',
    ...Array.from(
      new Set(sorted.map((c) => c.category).filter((c): c is NonNullable<Certification['category']> => Boolean(c)))
    ),
  ];
  const filtered =
    activeFilter === 'all' ? sorted : sorted.filter((c) => c.category === activeFilter);
  const selectedCert = id ? certifications.find((c) => c.id === id) : null;

  return (
    <section id="certifications" className="py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap items-center gap-4 mb-6"
        >
          <motion.span variants={fadeInUp} className="section-tag">Chapitre 07</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-neutral-900">
            Formations &amp; certifications
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px min-w-[60px] bg-gradient-to-r from-neutral-900/20 to-transparent"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <p className="text-neutral-600 text-lg max-w-2xl">
            Formations complétées, compétitions et attestations de participation vérifiables directement depuis les documents originaux.
          </p>
          <a
            href={CERTIFICATIONS_DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass px-5 py-2.5 rounded-full inline-flex items-center gap-2 text-xs shrink-0 w-fit"
          >
            <FolderOpen className="w-4 h-4" />
            Dossier Google Drive
            <ExternalLink className="w-3 h-3 opacity-60" />
          </a>
        </motion.div>

        {/* Category filter pills */}
        {availableFilters.length > 2 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="flex flex-wrap gap-2 mb-10"
          >
            {availableFilters.map((filter) => {
              const active = activeFilter === filter;
              const count =
                filter === 'all'
                  ? sorted.length
                  : sorted.filter((c) => c.category === filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-1.5 rounded-full font-mono text-xs border transition-all ${
                    active
                      ? 'bg-neutral-900 border-neutral-900 text-white shadow-sm'
                      : 'glass-pill border-neutral-900/[0.08] text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {filterLabels[filter] || filter}
                  <span className={`ml-1.5 ${active ? 'opacity-70' : 'text-neutral-400'}`}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}

        {!hasItems ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="glass-surface rounded-3xl p-10 text-center max-w-3xl mx-auto"
          >
            <Award className="w-10 h-10 text-neutral-900 mx-auto mb-4" />
            <h3 className="font-display text-xl text-neutral-900 mb-2">
              Formations &amp; certificats en cours de mise à jour
            </h3>
            <p className="text-neutral-600">
              De nouvelles attestations seront ajoutées ici bientôt.
            </p>
          </motion.div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${track}-${activeFilter}`}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((cert) => (
                <motion.div
                  key={cert.id}
                  variants={itemVariants}
                  onClick={() => navigate(`/certifications/${cert.id}`)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      navigate(`/certifications/${cert.id}`);
                    }
                  }}
                  className="glass-surface rounded-3xl overflow-hidden group cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-neutral-100 border-b border-neutral-900/[0.06] flex items-center justify-center overflow-hidden">
                    {cert.thumbnail ? (
                      <img
                        src={cert.thumbnail}
                        alt={cert.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <Award className="w-10 h-10 text-neutral-400" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent pointer-events-none" />
                    {cert.category && (
                      <span className="glass-pill absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-neutral-800">
                        {categoryLabels[cert.category]}
                      </span>
                    )}
                    {cert.duration && (
                      <span className="glass-pill absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-mono text-neutral-700 inline-flex items-center gap-1">
                        <Clock className="w-2.5 h-2.5" />
                        {cert.duration}
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-display font-semibold text-neutral-900 leading-snug">
                        {cert.title}
                      </h3>
                      {cert.featured && (
                        <span className="badge-featured inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono shrink-0">
                          <BadgeCheck className="w-3 h-3" /> Sélection
                        </span>
                      )}
                    </div>

                    <p className="font-mono text-xs text-neutral-600 mb-1">
                      {cert.issuer}
                      {cert.platform && cert.platform !== cert.issuer ? ` · ${cert.platform}` : ''}
                    </p>
                    <p className="font-mono text-[11px] text-neutral-500 mb-4">
                      {formatDate(cert.issueDate)}
                      {cert.expiryDate ? ` · Expire ${formatDate(cert.expiryDate)}` : ''}
                    </p>

                    <p className="text-neutral-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {cert.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {cert.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-0.5 rounded-full font-mono text-[11px] bg-white/75 text-neutral-700 border border-neutral-900/[0.08]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-neutral-900/[0.07] flex items-center justify-between text-xs font-mono">
                      <span className="text-accent group-hover:underline font-medium">
                        Voir les détails
                      </span>
                      <span className="text-neutral-500">
                        {cert.credentialId ? 'ID vérifiable' : cert.document ? 'Document joint' : 'Détails'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <CertificationModal
            cert={selectedCert}
            onClose={() => navigate('/certifications')}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certifications;
