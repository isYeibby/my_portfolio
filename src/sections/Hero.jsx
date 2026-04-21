import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Briefcase, Camera, ArrowRight } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { ImageBlock } from '../components/ui/ImageBlock';
import heroImage from '../assets/hero.jpg';
import { useLanguage } from '../context/LanguageContext';

export function Hero() {
  const { t } = useLanguage();

  return (
    <Section id="hero" className="pt-32">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-primary font-retro text-sm sm:text-base tracking-[0.3em] uppercase mb-4">
              {t('hero', 'systemReady')}
            </h2>
            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-6 text-foreground">
              Yhosmar <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Beltrán</span>
            </h1>
            <p className="text-lg text-muted-foreground font-sans max-w-xl leading-relaxed">
              {t('hero', 'subtitle')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 mt-4"
          >
            <a href="https://github.com/isYeibby" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-sans font-medium hover:scale-105 transition-transform shadow-lg shadow-primary/20">
              <Code2 size={18} /> isYeibby
            </a>
            <a href="https://linkedin.com/in/yeibby" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-full border border-muted glass hover:bg-white/10 transition-colors">
              <Briefcase size={18} /> yeibby
            </a>
            <a href="https://instagram.com/yhosvmx" target="_blank" rel="noreferrer" className="flex items-center gap-2 p-3 rounded-full border border-muted glass hover:text-secondary transition-colors">
              <Camera size={18} />
            </a>
          </motion.div>
        </div>

        <div className="lg:col-span-5 order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.4, type: "spring" }}
            className="relative"
          >
            <ImageBlock
              src={heroImage}
              alt="Yhosmar Beltrán Portrait"
              aspectRatio="square"
              className="w-full max-w-md mx-auto"
            />
            {/* Decorative retro elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
