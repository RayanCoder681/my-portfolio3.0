import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  MapPin, Mail, GraduationCap, Code2, BookMarked, User,
  Globe, Cpu, Gamepad2, ShieldCheck, Trophy, Coffee,
} from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { useTrack } from '../context/TrackContext';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../utils/animations';

const education = [
  {
    degree: 'Enseignement secondaire',
    school: 'Lycée de la Cité Verte',
    year: '2017–2024',
    mention: 'Mention Très Bien',
  },
  {
    degree: 'Génie Informatique',
    school: 'École Nationale Supérieure Polytechnique de Yaoundé (ENSPY)',
    year: '2024–2029',
    mention: 'En cours',
  },
];

const interests = [
  { icon: Globe, label: 'Développement web' },
  { icon: Cpu, label: 'IA scientifique' },
  { icon: Gamepad2, label: 'Jeux vidéo' },
  { icon: ShieldCheck, label: 'Réseaux & cybersécurité' },
  { icon: Trophy, label: 'Football' },
  { icon: Coffee, label: 'Café de spécialité' },
];

const About = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { personalInfo, certifications } = usePortfolioData();
  const { track } = useTrack();
  const [imgError, setImgError] = useState(false);

  const featuredCerts = certifications.filter((c) => c.featured).slice(0, 3);
  const highlightedCerts = featuredCerts.length > 0 ? featuredCerts : certifications.slice(0, 3);

  const specs =
    track === 'web'
      ? [
          { label: 'Stack principale', value: 'React / TypeScript' },
          { label: 'Styling', value: 'TailwindCSS' },
          { label: 'Backend', value: 'HonoJS / PostgreSQL' },
          { label: 'Approche', value: 'UI claire & scalable' },
          { label: 'Langues', value: 'FR, EN' },
        ]
      : [
          { label: 'Langage principal', value: 'Python' },
          { label: 'Calcul scientifique', value: 'NumPy / Pandas' },
          { label: 'Cap actuel', value: 'ML & Deep Learning' },
          { label: 'Méthode', value: 'From scratch' },
          { label: 'Langues', value: 'FR, EN' },
        ];

  return (
    <section id="about" className="py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          <motion.span variants={fadeInUp} className="section-tag">Chapitre 01</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-neutral-900">
            Mon histoire
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px min-w-[60px] bg-gradient-to-r from-neutral-900/20 to-transparent"
          />
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Left: Portrait frame */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6"
          >
            <motion.div
              variants={fadeInLeft}
              className="relative group mx-auto xl:mx-0 w-full max-w-md"
            >
              <div className="relative aspect-square md:aspect-[4/5] xl:aspect-square">
                {/* Main glass frame */}
                <div className="relative h-full w-full glass-modal rounded-[1.75rem] p-2.5 overflow-hidden">
                  <div className="relative h-full w-full rounded-[1.25rem] overflow-hidden bg-neutral-100">
                    {!imgError ? (
                      <img
                        loading="lazy"
                        src="/images/rayan-portrait.jpg"
                        alt={personalInfo.name}
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-100">
                        <div className="w-24 h-24 rounded-full border border-neutral-900/15 flex items-center justify-center mb-4">
                          <User className="w-10 h-10 text-neutral-400" />
                        </div>
                        <p className="font-mono text-[10px] text-neutral-500 uppercase tracking-[0.2em]">
                          {personalInfo.name}
                        </p>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/40 rounded-[1.25rem]" />
                  </div>
                </div>

                {/* Floating glass status pills */}
                <div className="absolute -right-3 top-1/4 translate-x-1/2 hidden xl:flex flex-col gap-2.5">
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.45 }}
                    className="glass-pill rounded-full px-4 py-2 flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span className="font-mono text-[10px] text-neutral-800 uppercase tracking-wider whitespace-nowrap">
                      En évolution
                    </span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.6 }}
                    className="glass-pill rounded-full px-4 py-2"
                  >
                    <span className="font-mono text-[10px] text-neutral-600 uppercase tracking-wider whitespace-nowrap">
                      ENSPY · Yaoundé
                    </span>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Interests (desktop) */}
            <motion.div variants={fadeInLeft} className="mt-2 hidden xl:block">
              <p className="font-mono text-[10px] text-neutral-500 tracking-[0.2em] uppercase mb-3 flex items-center gap-2">
                <span className="w-4 h-px bg-neutral-900/25" />
                Centres d&apos;intérêt
              </p>
              <div className="flex flex-wrap gap-2">
                {interests.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-neutral-700 text-xs hover:text-neutral-900 transition-colors cursor-default"
                  >
                    <Icon className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span className="font-mono">{label}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Bio Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="lg:col-span-12 xl:col-span-7 flex flex-col gap-7"
          >
            <div className="flex flex-col gap-5">
              <motion.p variants={fadeInRight} className="text-neutral-900 text-lg sm:text-xl leading-relaxed font-body font-medium">
                {personalInfo.bio}
              </motion.p>

              <motion.p variants={fadeInRight} className="text-neutral-600 leading-relaxed font-body">
                Mon parcours s&apos;appuie sur des bases solides en mathématiques appliquées et en génie informatique à l&apos;ENSPY. Je privilégie une compréhension profonde — implémenter les algorithmes à la main avec NumPy avant d&apos;aborder des frameworks plus abstraits.
              </motion.p>

              <motion.p variants={fadeInRight} className="text-neutral-600 leading-relaxed font-body">
                Je m&apos;intéresse particulièrement au <span className="text-neutral-900 font-medium">Machine Learning</span>, aux <span className="text-neutral-900 font-medium">systèmes agentiques</span> et à la création d&apos;interfaces web modernes. J&apos;aime apprendre en construisant, documenter mes erreurs et partager ce que je découvre avec la communauté.
              </motion.p>
            </div>

            {/* Contact info grid */}
            <motion.div variants={fadeInRight} className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="glass-surface rounded-2xl flex items-center gap-3.5 px-5 py-4">
                <div className="w-10 h-10 rounded-full bg-neutral-900/[0.06] flex items-center justify-center text-neutral-900 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">Localisation</span>
                  <span className="text-sm text-neutral-900 font-medium truncate">{personalInfo.location}</span>
                </div>
              </div>

              <div className="glass-surface rounded-2xl flex items-center gap-3.5 px-5 py-4">
                <div className="w-10 h-10 rounded-full bg-neutral-900/[0.06] flex items-center justify-center text-neutral-900 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">Communication</span>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="text-sm text-neutral-900 font-medium hover:underline truncate"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Mobile interests */}
            <motion.div variants={fadeInRight} className="xl:hidden mt-1">
              <p className="font-mono text-[10px] text-neutral-500 tracking-[0.2em] uppercase mb-3 flex items-center gap-2">
                <span className="w-4 h-px bg-neutral-900/25" />
                Centres d&apos;intérêt
              </p>
              <div className="flex flex-wrap gap-2">
                {interests.map(({ icon: Icon, label }) => (
                  <span
                    key={label}
                    className="glass-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-neutral-700 text-xs cursor-default"
                  >
                    <Icon className="w-3.5 h-3.5 text-accent shrink-0" />
                    {label}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom row: 3 glass cards */}
        <div className="grid lg:grid-cols-3 gap-6 mt-20">
          {/* Education */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="glass-surface rounded-3xl p-7 relative overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-2xl bg-neutral-900/[0.06] flex items-center justify-center text-neutral-900">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-neutral-900">Parcours académique</h3>
            </div>
            <div className="flex flex-col gap-6">
              {education.map((edu) => (
                <div key={edu.degree} className="relative pl-5 border-l border-neutral-900/15 py-0.5">
                  <div className="absolute -left-[4.5px] top-2 w-2 h-2 rounded-full bg-neutral-900 ring-4 ring-white/80" />
                  <p className="font-mono text-[10px] text-neutral-500 mb-1">{edu.year}</p>
                  <p className="font-semibold text-neutral-900 text-sm">{edu.degree}</p>
                  <p className="text-neutral-600 text-xs mt-1 leading-relaxed">{edu.school}</p>
                  <p className="font-mono text-[10px] text-neutral-700 mt-2 inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {edu.mention}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Specs */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: 0.08 }}
            className="glass-surface rounded-3xl p-7 relative overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-2xl bg-neutral-900/[0.06] flex items-center justify-center text-neutral-900">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-neutral-900">En un coup d&apos;œil</h3>
            </div>
            <div className="flex flex-col">
              {specs.map((fact) => (
                <div
                  key={fact.label}
                  className="flex justify-between items-center gap-4 py-2.5 border-b border-neutral-900/[0.07] last:border-0"
                >
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider">
                    {fact.label}
                  </span>
                  <span className="font-mono text-xs text-neutral-900 text-right">{fact.value}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Real featured certifications teaser */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: 0.16 }}
            className="glass-surface rounded-3xl p-7 relative overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-2xl bg-neutral-900/[0.06] flex items-center justify-center text-neutral-900">
                <BookMarked className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-semibold text-neutral-900">Certifs récentes</h3>
            </div>
            <div className="flex flex-col gap-3">
              {highlightedCerts.map((cert) => (
                <a
                  key={cert.id}
                  href={`/certifications/${cert.id}`}
                  className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-white/70 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-900 mt-2 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm text-neutral-900 font-medium leading-snug">{cert.title}</p>
                    <p className="font-mono text-[11px] text-neutral-500 mt-0.5 truncate">{cert.issuer}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
