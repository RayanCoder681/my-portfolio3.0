import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import NeuralBackground from './components/NeuralBackground';
import ScrollProgress from './components/ScrollProgress';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { TrackProvider } from './context/TrackContext';
import { ThemeProvider } from './context/ThemeContext';
import N8nChatWidget from './components/chat/N8nChatWidget';

function App() {
  return (
    <ThemeProvider>
      <TrackProvider>
        <BrowserRouter>
          {/* Neural canvas background */}
          <NeuralBackground />

          {/* Scroll progress */}
          <ScrollProgress />

          {/* Grid overlay & atmospheric mineral washes */}
          <div className="fixed inset-0 neural-grid pointer-events-none z-0 opacity-80" />
          <div className="fixed inset-0 pointer-events-none z-0 bg-gradient-to-b from-white/75 via-transparent to-[#EFEFE9]/65 dark:from-[#07080B]/70 dark:via-transparent dark:to-[#040507]/85" />
          <div className="fixed -top-40 left-[8%] w-[36rem] h-[36rem] rounded-full pointer-events-none z-0 blur-3xl opacity-45 dark:opacity-20 bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(226,232,240,0.45)_55%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(148,163,184,0.28)_0%,rgba(51,65,85,0.14)_55%,transparent_75%)]" />
          <div className="fixed top-[28%] -right-32 w-[30rem] h-[30rem] rounded-full pointer-events-none z-0 blur-3xl opacity-35 dark:opacity-18 bg-[radial-gradient(circle,rgba(209,250,229,0.55)_0%,rgba(224,231,255,0.35)_50%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(16,185,129,0.22)_0%,rgba(59,130,246,0.14)_50%,transparent_75%)]" />
          <div className="fixed bottom-[8%] -left-24 w-[28rem] h-[28rem] rounded-full pointer-events-none z-0 blur-3xl opacity-30 dark:opacity-15 bg-[radial-gradient(circle,rgba(241,245,249,0.9)_0%,rgba(254,243,199,0.35)_55%,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(99,102,241,0.18)_0%,rgba(15,23,42,0.12)_55%,transparent_75%)]" />

          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-void-50 focus:text-void-900 focus:rounded-full font-mono text-sm shadow-neural">Aller au contenu</a>
          {/* App shell */}
          <div className="relative z-10 min-h-screen flex flex-col">
            <Navbar />

            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<Home />} />
                <Route path="/skills" element={<Home />} />
                <Route path="/projects" element={<Home />} />
                <Route path="/project/:id" element={<Home />} />
                <Route path="/experience" element={<Home />} />
                <Route path="/publications" element={<Home />} />
                <Route path="/publications/:id" element={<Home />} />
                <Route path="/community" element={<Home />} />
                <Route path="/community/:id" element={<Home />} />
                <Route path="/certifications" element={<Home />} />
                <Route path="/certifications/:id" element={<Home />} />
                <Route path="/contact" element={<Home />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AnimatePresence>

            <Footer />
          </div>
          <N8nChatWidget />
          <Analytics />
        </BrowserRouter>
      </TrackProvider>
    </ThemeProvider>
  );
}

export default App;
