import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { MapPin, Calendar, Briefcase } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function About() {
  const { t } = useLanguage();

  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h3 className="text-primary font-retro text-sm tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
            <span className="w-8 h-px bg-primary inline-block"></span> 01 // About
          </h3>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 text-foreground">
            {t('about', 'title')}
          </h2>
          <p className="text-xl md:text-2xl font-sans text-muted-foreground leading-relaxed mb-6">
            {t('about', 'description')}
          </p>
        </div>

        <motion.div 
          whileHover={{ y: -5 }}
          className="glass p-8 rounded-[2rem] relative overflow-hidden group border-muted/20 shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-secondary/20 transition-colors" />
          
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-inner">
              <Briefcase size={26} />
            </div>
            <div>
              <h4 className="text-xl font-display font-bold text-foreground">{t('about', 'internship')}</h4>
              <p className="text-sm font-retro tracking-widest text-muted-foreground mt-1 uppercase">DATA-UNSIS</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-muted-foreground font-sans">
              <MapPin size={18} className="text-accent" />
              <span>{t('about', 'university')}</span>
            </div>
            <div className="flex items-center gap-3 text-muted-foreground font-sans">
              <Calendar size={18} className="text-primary" />
              <span>{t('about', 'date')}</span>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-white/5">
            <p className="text-sm text-foreground/80 font-sans leading-relaxed">
              {t('about', 'internshipDesc')}
            </p>
          </div>
          
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-secondary" />
        </motion.div>
      </div>
    </Section>
  );
}
