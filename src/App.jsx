import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { useTheme } from './hooks/useTheme.js';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import ThemeCustomizerModal from './components/ThemeCustomizerModal.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Education from './sections/Education.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';
import Achievements from './sections/Achievements.jsx';
import Certifications from './sections/Certifications.jsx';
import Contact from './sections/Contact.jsx';

export default function App() {
  const {
    theme,
    setTheme,
    toggleTheme,
    accent,
    setAccent,
    resetCustomization,
  } = useTheme();
  const [customizerOpen, setCustomizerOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-[var(--accent-focal)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--accent-contrast)]"
        >
          Skip to main content
        </a>

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCustomizer={() => setCustomizerOpen(true)}
        />

        <main id="main-content">
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Achievements />
          <Certifications />
          <Contact />
        </main>

        <Footer />
        <ScrollToTop />

        <ThemeCustomizerModal
          isOpen={customizerOpen}
          onClose={() => setCustomizerOpen(false)}
          theme={theme}
          onSelectTheme={setTheme}
          accent={accent}
          onSelectAccent={setAccent}
          onReset={resetCustomization}
        />
      </div>
    </MotionConfig>
  );
}
