import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useParams, useNavigate } from 'react-router-dom';
import { Award, BadgeCheck, Calendar, ExternalLink, FileText, X } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { fadeInUp, staggerContainer, itemVariants } from '../utils/animations';
import type { Certification } from '../types';

// Accepte 'YYYY', 'YYYY-MM' et 'YYYY-MM-DD' : la précision affichée suit celle de la donnée.
const formatDate = (value: string) => {
  const [year, month, day] = value.split('-');
  if (!month) return year;

  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long' };
  if (day) options.day = 'numeric';

  return new Date(Number(year), Number(month) - 1, day ? Number(day) : 1)
    .toLocaleDateString('fr-FR', options);
};

const CertificationModal = ({ cert, onClose }: { cert: Certification; onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6"
  >
    <div className="absolute inset-0 bg-void-950/90 backdrop-blur-xl" onClick={onClose} />

    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 30 }}
      className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto neural-card rounded-3xl bg-void-800 shadow-2xl p-8 md:p-16"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2.5 rounded-full bg-void-700/50 text-void-100 hover:bg-void-600 hover:text-white transition-all z-10 hover:scale-110 active:scale-95"
      >
        <X className="w-5 h-5" />
      </button>

      <div className="mb-8 flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border tracking-wider uppercase text-neural-300 border-neural-300/40 bg-neural-300/10">
          <BadgeCheck className="w-3.5 h-3.5" />
          Certification
        </span>
        <span className="text-void-400 font-mono text-xs ml-auto">
          {formatDate(cert.issueDate)}
        </span>
      </div>

      <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4 leading-[1.15] tracking-tight">
        {cert.title}
      </h2>
      <p className="font-mono text-sm text-plasma-400 mb-10">{cert.issuer}</p>

      <div className="flex flex-wrap items-center gap-y-4 gap-x-8 mb-12 pb-8 border-b border-void-400/10">
        <div className="flex items-start gap-3 text-void-200">
          <Calendar className="w-5 h-5 mt-0.5 text-neural-300 shrink-0" />
          <div className="text-sm">
            <span className="text-void-400 block uppercase text-[10px] tracking-widest mb-1">
              Obtenue le
            </span>
            <p className="font-medium text-void-100">{formatDate(cert.issueDate)}</p>
          </div>
        </div>

        {cert.expiryDate && (
          <div className="flex items-start gap-3 text-void-200">
            <Calendar className="w-5 h-5 mt-0.5 text-neural-300 shrink-0" />
            <div className="text-sm">
              <span className="text-void-400 block uppercase text-[10px] tracking-widest mb-1">
                Valide jusqu'au
              </span>
              <p className="font-medium text-void-100">{formatDate(cert.expiryDate)}</p>
            </div>
          </div>
        )}

        {cert.credentialId && (
          <div className="flex items-start gap-3 text-void-200">
            <BadgeCheck className="w-5 h-5 mt-0.5 text-neural-300 shrink-0" />
            <div className="text-sm">
              <span className="text-void-400 block uppercase text-[10px] tracking-widest mb-1">
                Identifiant
              </span>
              <p className="font-mono text-void-100">{cert.credentialId}</p>
            </div>
          </div>
        )}
      </div>

      <div className="mb-12 bg-void-900/50 rounded-2xl p-6 md:p-8 border border-void-400/10">
        <h4 className="font-mono text-[10px] text-neural-300 uppercase tracking-[0.2em] mb-4">
          Description
        </h4>
        <p className="text-void-100 text-base leading-relaxed opacity-90">{cert.description}</p>
      </div>

      {cert.document && (
        <div className="mb-12">
          <h4 className="font-mono text-[10px] text-neural-300 uppercase tracking-[0.2em] mb-6">
            Aperçu / document
          </h4>
          <div className="rounded-2xl overflow-hidden border border-void-400/20 bg-void-950">
            {cert.document.type === 'pdf' ? (
              <iframe
                src={cert.document.url}
                title={`Certificat — ${cert.title}`}
                className="w-full h-[60vh]"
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
        <div className="flex flex-wrap gap-2.5 mb-12">
          {cert.skills.map((skill) => (
            <span
              key={skill}
              className="px-2 py-0.5 rounded font-mono text-xs bg-void-500/40 text-void-100"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-void-400/10">
        {cert.credentialUrl && (
          <a
            href={cert.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-void-100 hover:text-neural-300 transition-colors font-mono text-sm group"
          >
            <ExternalLink className="w-5 h-5" />
            <span className="border-b border-transparent group-hover:border-neural-300">
              Vérifier / voir la source
            </span>
          </a>
        )}
        {cert.document && (
          <a
            href={cert.document.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-void-100 hover:text-neural-300 transition-colors font-mono text-sm group"
          >
            <FileText className="w-5 h-5" />
            <span className="border-b border-transparent group-hover:border-neural-300">
              Ouvrir le document
            </span>
          </a>
        )}
      </div>
    </motion.div>
  </motion.div>
);

const Certifications = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });
  const { certifications } = usePortfolioData();

  const hasItems = certifications.length > 0;

  const sorted = [...certifications].sort((a, b) => b.issueDate.localeCompare(a.issueDate));
  const selectedCert = id ? certifications.find((c) => c.id === id) : null;

  return (
    <section id="certifications" className="py-32 relative" ref={ref}>
      <div className="absolute right-1/4 top-1/2 w-96 h-96 -translate-y-1/2 rounded-full bg-neural-300/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-4 mb-16"
        >
          <motion.span variants={fadeInUp} className="section-tag">Chapitre 07</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-white">
            Certifications
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px bg-gradient-to-r from-neural-300/30 to-transparent"
          />
        </motion.div>

        {!hasItems ? (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="neural-card rounded-xl p-10 text-center max-w-3xl mx-auto">
            <Award className="w-10 h-10 text-neural-300 mx-auto mb-4" />
            <h3 className="font-display text-xl text-white mb-2">Certifications en cours de mise à jour</h3>
            <p className="text-void-200">De nouvelles certifications et attestations seront ajoutées ici bientôt. En attendant, mon parcours et mes projets reflètent déjà mon apprentissage continu.</p>
          </motion.div>
        ) : (
        /* Cards grid */
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {sorted.map((cert) => (
            <motion.div
              key={cert.id}
              variants={itemVariants}
              onClick={() => navigate(`/certifications/${cert.id}`)}
              className="neural-card rounded-xl overflow-hidden group hover:border-neural-300/30 transition-all cursor-pointer flex flex-col"
            >
              <div className="aspect-[16/10] bg-void-900/60 border-b border-void-400/10 flex items-center justify-center overflow-hidden">
                {cert.thumbnail ? (
                  <img
                    src={cert.thumbnail}
                    alt={cert.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <Award className="w-10 h-10 text-void-400 group-hover:text-neural-300/40 transition-colors" />
                )}
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-display font-semibold text-white leading-snug group-hover:text-neural-300 transition-colors">
                    {cert.title}
                  </h3>
                  {cert.featured && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono border border-neural-300/30 text-neural-300 bg-neural-300/10 shrink-0">
                      <BadgeCheck className="w-3 h-3" /> Mise en avant
                    </span>
                  )}
                </div>

                <p className="font-mono text-xs text-plasma-400 mb-1">{cert.issuer}</p>
                <p className="font-mono text-xs text-void-300 mb-4">
                  {formatDate(cert.issueDate)}{cert.expiryDate ? ` · Expire ${formatDate(cert.expiryDate)}` : ''}
                </p>

                <p className="text-void-100 text-sm leading-relaxed mb-4 line-clamp-3">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {cert.skills.slice(0, 4).map((skill) => (
                    <span key={skill} className="px-2 py-0.5 rounded font-mono text-xs bg-void-500/40 text-void-100">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-void-400/10 flex items-center justify-between text-xs font-mono">
                  <span className="text-neural-300 group-hover:underline">Voir les détails</span>
                  <span className="text-void-300">{cert.credentialUrl ? 'Source vérifiable' : 'Document / aperçu'}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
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
