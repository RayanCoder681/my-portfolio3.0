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
      color: 'hover:text-white hover:border-white/30',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      handle: 'Rayan Diatsa',
      url: personalInfo.linkedin,
      description: 'Réseau professionnel',
      color: 'hover:text-blue-400 hover:border-blue-400/30',
    },
    {
      icon: BookOpen,
      label: 'Google Scholar',
      handle: 'Rayan Diatsa',
      url: personalInfo.scholar,
      description: 'Profil académique & veille',
      color: 'hover:text-neural-300 hover:border-neural-300/30',
    },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const subject = encodeURIComponent(`[Portfolio] ${form.subject || 'Contact'} — ${form.name}`);
      const body = encodeURIComponent(`Nom: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
      window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
      await new Promise((res) => setTimeout(res, 400));
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-32 relative" ref={ref}>
      <div className="absolute inset-x-0 bottom-0 h-96 bg-gradient-to-t from-neural-300/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex items-center gap-4 mb-6"
        >
          <motion.span variants={fadeInUp} className="section-tag">Épilogue</motion.span>
          <motion.h2 variants={fadeInUp} className="font-display text-4xl font-bold text-white">
            Contact
          </motion.h2>
          <motion.div
            variants={fadeInUp}
            className="flex-1 h-px bg-gradient-to-r from-neural-300/30 to-transparent"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="text-void-100 text-lg mb-16 max-w-2xl"
        >
          Une idée, un projet, une opportunité ou simplement envie d'échanger ? Je suis toujours partant pour discuter de tech, d'IA et de belles collaborations.
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left: Contact form */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="neural-card rounded-xl p-8 flex flex-col items-center gap-4 text-center h-full justify-center"
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle className="w-16 h-16 text-green-400" />
                </motion.div>
                <h3 className="font-display text-2xl font-bold text-white">Message envoyé !</h3>
                <p className="text-void-100">Merci pour ton message. Je te réponds généralement sous 24 à 48 heures.</p>
                <button
                  onClick={() => { setStatus('idle'); setForm({ name: '', email: '', subject: '', message: '' }); }}
                  className="btn-neural px-6 py-3 rounded mt-4"
                >
                  Envoyer un autre message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="neural-card rounded-xl p-8 flex flex-col gap-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="font-mono text-xs text-neural-400 mb-2 block">NOM</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Ton nom"
                      className="w-full bg-void-600/50 border border-void-300/20 rounded px-4 py-2.5 text-white placeholder-void-300 font-body text-sm focus:outline-none focus:border-neural-300/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-xs text-neural-400 mb-2 block">EMAIL</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="ton.email@exemple.com"
                      className="w-full bg-void-600/50 border border-void-300/20 rounded px-4 py-2.5 text-white placeholder-void-300 font-body text-sm focus:outline-none focus:border-neural-300/50 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-xs text-neural-400 mb-2 block">SUJET</label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="w-full bg-void-600/50 border border-void-300/20 rounded px-4 py-2.5 text-white font-body text-sm focus:outline-none focus:border-neural-300/50 transition-colors"
                  >
                    <option value="">Choisir un sujet...</option>
                    <option value="collaboration">Collaboration / projet</option>
                    <option value="job">Opportunité / stage</option>
                    <option value="consulting">Aide technique / conseil</option>
                    <option value="speaking">Événement / intervention</option>
                    <option value="other">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="font-mono text-xs text-neural-400 mb-2 block">MESSAGE</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Parle-moi de ton projet, de ton idée ou de ta question..."
                    className="w-full bg-void-600/50 border border-void-300/20 rounded px-4 py-2.5 text-white placeholder-void-300 font-body text-sm focus:outline-none focus:border-neural-300/50 transition-colors resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    Une erreur est survenue. Tu peux réessayer ou m'écrire directement par email.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-neural px-6 py-3 rounded flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {status === 'loading' ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-neural-300 border-t-transparent rounded-full"
                      />
                      Envoi...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Envoyer le message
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
            className="flex flex-col gap-6"
          >
            {/* Direct email */}
            <motion.div variants={fadeInRight} className="neural-card rounded-xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="w-5 h-5 text-neural-300" />
                <span className="font-mono text-xs text-neural-400 tracking-widest">EMAIL DIRECT</span>
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="font-display text-xl font-semibold text-white hover:text-neural-300 transition-colors flex items-center gap-2 group"
              >
                {personalInfo.email}
                <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
              <p className="text-void-200 text-sm mt-2">Temps de réponse : généralement sous 24h</p>
            </motion.div>

            {/* Social links */}
            {socials.map((social) => (
              <motion.a
                key={social.label}
                variants={fadeInRight}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`neural-card rounded-xl p-5 flex items-center gap-4 text-void-200 border transition-all ${social.color}`}
              >
                <social.icon className="w-6 h-6 shrink-0" />
                <div className="flex-1">
                  <div className="font-display font-semibold">{social.label}</div>
                  <div className="font-mono text-xs text-void-300">{social.handle}</div>
                  <div className="text-sm mt-0.5">{social.description}</div>
                </div>
                <ExternalLink className="w-4 h-4 opacity-50 shrink-0" />
              </motion.a>
            ))}

            {/* Availability */}
            <motion.div variants={fadeInRight} className="neural-card rounded-xl p-5 border-green-400/20">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="font-mono text-xs text-green-400">DISPONIBLE</span>
              </div>
              <p className="text-void-100 text-sm">
                Ouvert aux stages, projets, collaborations et opportunités autour de l'IA et du développement web.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
