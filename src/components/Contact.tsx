import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, Github, Linkedin, BookOpen, Send, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { fadeInLeft, fadeInRight, staggerContainer, fadeInUp } from '../utils/animations';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

const Contact = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<FormStatus>('idle');
  const { personalInfo } = usePortfolioData();

  const socials = [
    {
      icon: Github,
      label: 'GitHub',
      handle: 'RayanCoder681',
      url: personalInfo.github,
      description: 'Projets open source & code',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      handle: 'Rayan Diatsa',
      url: personalInfo.linkedin,
      description: 'Réseau professionnel',
    },
    {
      icon: BookOpen,
      label: 'Google Scholar',
      handle: 'Rayan Diatsa',
      url: personalInfo.scholar,
      description: 'Profil académique & veille',
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const subject = encodeURIComponent(`[Portfolio] ${form.subject || 'Contact'} — ${form.name}`);
      const body = encodeURIComponent(`Nom: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      await new Promise((res) => setTimeout(res, 350));
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-28 relative" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap items-center gap-4 mb-6"
        >
          <motion.span variants={fadeInUp} className="section-tag">Épilogue</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-neutral-900">
            Contact
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px min-w-[60px] bg-gradient-to-r from-neutral-900/20 to-transparent"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.15 }}
          className="text-neutral-600 text-lg mb-14 max-w-2xl"
        >
          Une idée, un projet, une opportunité ou simplement envie d&apos;échanger ? Je suis toujours partant pour discuter de tech, d&apos;IA et de belles collaborations.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-10 xl:gap-14">
          {/* Left: Contact form */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-surface rounded-3xl p-10 flex flex-col items-center gap-4 text-center h-full justify-center"
              >
                <CheckCircle className="w-12 h-12 text-emerald-600" />
                <h3 className="font-display text-2xl font-bold text-neutral-900">
                  Client mail ouvert
                </h3>
                <p className="text-neutral-600 max-w-md text-sm leading-relaxed">
                  Ton brouillon est prêt dans ton application mail. Il ne reste plus qu&apos;à cliquer sur Envoyer — ou à m&apos;écrire directement à{' '}
                  <a href={`mailto:${personalInfo.email}`} className="text-neutral-900 font-medium underline">
                    {personalInfo.email}
                  </a>.
                </p>
                <button
                  onClick={() => {
                    setStatus('idle');
                    setForm({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="btn-glass px-6 py-2.5 rounded-full mt-3 text-xs"
                >
                  Préparer un autre message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-surface rounded-3xl p-7 sm:p-8 flex flex-col gap-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider mb-2 block"
                    >
                      Nom
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Ton nom"
                      className="w-full glass-input rounded-2xl px-4 py-3 font-body text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider mb-2 block"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="ton.email@exemple.com"
                      className="w-full glass-input rounded-2xl px-4 py-3 font-body text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider mb-2 block"
                  >
                    Sujet
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="w-full glass-input rounded-2xl px-4 py-3 font-body text-sm"
                  >
                    <option value="">Choisir un sujet...</option>
                    <option value="Collaboration / projet">Collaboration / projet</option>
                    <option value="Opportunité / stage">Opportunité / stage</option>
                    <option value="Aide technique / conseil">Aide technique / conseil</option>
                    <option value="Événement / intervention">Événement / intervention</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider mb-2 block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Parle-moi de ton projet, de ton idée ou de ta question..."
                    className="w-full glass-input rounded-2xl px-4 py-3 font-body text-sm resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-700 text-sm">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    Une erreur est survenue. Tu peux m&apos;écrire directement par email.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-neural px-6 py-3.5 rounded-full flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                      Ouverture...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Préparer l&apos;email
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Socials & info */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-4"
          >
            {/* Direct email */}
            <motion.div variants={fadeInRight} className="glass-surface rounded-3xl p-6">
              <div className="flex items-center gap-2.5 mb-3">
                <Mail className="w-4 h-4 text-neutral-900" />
                <span className="font-mono text-[11px] text-neutral-500 tracking-[0.2em] uppercase">
                  Email direct
                </span>
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="font-display text-xl font-semibold text-neutral-900 hover:underline inline-flex items-center gap-2 group break-all"
              >
                {personalInfo.email}
                <ExternalLink className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity shrink-0" />
              </a>
              <p className="text-neutral-500 text-sm mt-2">
                Temps de réponse : généralement sous 24 à 48 h
              </p>
            </motion.div>

            {/* Social links */}
            {socials.map((social) => (
              <motion.a
                key={social.label}
                variants={fadeInRight}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-surface rounded-3xl p-5 flex items-center gap-4 text-neutral-700 hover:text-neutral-900"
              >
                <div className="w-11 h-11 rounded-2xl bg-neutral-900/[0.06] flex items-center justify-center text-neutral-900 shrink-0">
                  <social.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-display font-semibold text-neutral-900">{social.label}</div>
                  <div className="font-mono text-xs text-neutral-500">{social.handle}</div>
                  <div className="text-sm text-neutral-600 mt-0.5">{social.description}</div>
                </div>
                <ExternalLink className="w-4 h-4 opacity-40 shrink-0" />
              </motion.a>
            ))}

            {/* Availability */}
            <motion.div variants={fadeInRight} className="glass-surface rounded-3xl p-5">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] text-neutral-700 tracking-wider uppercase">
                  Disponible
                </span>
              </div>
              <p className="text-neutral-600 text-sm leading-relaxed">
                Ouvert aux stages, projets, collaborations et opportunités autour de l&apos;IA et du développement web.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
