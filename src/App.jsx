import React, { useState, useEffect } from 'react';
import { Navbar } from './components/ui/Navbar';
import { Hero } from './sections/Hero';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Contact } from './sections/Contact';
import { LanguageProvider } from './context/LanguageContext';
import { useLanguage } from './context/useLanguage';

const VALID_THEMES = ['light', 'dark-blue', 'dark-plum'];

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem('yeibby-theme');
    if (saved && VALID_THEMES.includes(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function AppContent() {
  const [theme, setTheme] = useState(getInitialTheme);
  const { content } = useLanguage();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem('yeibby-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-accent focus:bg-surface focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-foreground"
      >
        {content.nav.skipToContent}
      </a>

      <Navbar theme={theme} setTheme={setTheme} />

      <main id="main-content">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <footer className="border-t border-border bg-surface/90">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-2 px-6 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="font-medium text-foreground">
            &copy; {new Date().getFullYear()} {content.footer.rights}
          </p>
          <p className="font-mono">{content.footer.note}</p>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
