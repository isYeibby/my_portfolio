import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Home, User, Code, FolderGit2, Languages } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useLanguage } from '../../context/LanguageContext';

export function DynamicIsland({ toggleTheme, isDark }) {
  const [expanded, setExpanded] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', icon: Home, label: language === 'es' ? 'Inicio' : 'Home' },
    { id: 'about', icon: User, label: language === 'es' ? 'Sobre mí' : 'About me' },
    { id: 'skills', icon: Code, label: 'Skills' },
    { id: 'projects', icon: FolderGit2, label: language === 'es' ? 'Proyectos' : 'Projects' },
  ];

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setExpanded(false);
  }

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center">
      <motion.nav
        layout
        initial={{ borderRadius: 32 }}
        animate={{
          width: expanded ? 320 : (scrolled ? 160 : 240),
          height: expanded ? 220 : 50,
          borderRadius: expanded ? 24 : 32,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className={cn(
          "bg-foreground text-background shadow-2xl flex flex-col overflow-hidden",
          "border border-white/10"
        )}
      >
        <div className="h-[50px] flex items-center justify-between px-4 w-full cursor-pointer" onClick={() => setExpanded(!expanded)}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-display font-bold text-sm tracking-widest uppercase">
              {expanded ? 'Menú' : (scrolled ? 'YB' : 'Yhosmar B.')}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleLanguage();
              }}
              className="p-1.5 rounded-full hover:bg-white/10 transition-colors font-retro text-[10px] uppercase font-bold tracking-widest flex items-center gap-1"
            >
              <Languages size={14} /> {language}
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                toggleTheme();
              }}
              className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex-1 w-full px-4 pb-4 flex flex-col justify-center gap-2"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="flex items-center gap-3 w-full p-2 text-sm rounded-lg hover:bg-white/10 transition-colors"
                >
                  <item.icon size={16} className="text-primary" />
                  <span className="font-sans">{item.label}</span>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
