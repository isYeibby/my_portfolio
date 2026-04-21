import React, { useState, useEffect } from 'react';
import { DynamicIsland } from './components/ui/DynamicIsland';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function AppContent() {
  const [isDark, setIsDark] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Global Noise Overlay */}
      <div className="noise-overlay" />
      
      <DynamicIsland toggleTheme={toggleTheme} isDark={isDark} />
      
      <main className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Skills />
        <Projects />
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-muted-foreground font-sans border-t border-muted/20 mt-20 relative z-10">
        <p className="text-sm font-retro tracking-widest uppercase">
          &copy; {new Date().getFullYear()} {t('footer', 'copyright')}
        </p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;
