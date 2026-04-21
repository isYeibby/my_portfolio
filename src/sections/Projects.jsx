import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { ImageBlock } from '../components/ui/ImageBlock';
import { ExternalLink, Code2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Projects() {
  const { t } = useLanguage();

  const projects = [
    {
      title: "ANDROMEDA//OS",
      description: t('projects', 'andromedaDesc'),
      tech: ["React", "Framer Motion", "Tailwind CSS"],
      image: null, // Fallback to gradient
      gradient: "bg-gradient-to-br from-primary/40 via-background to-secondary/20"
    },
    {
      title: "DATA-UNSIS",
      description: t('projects', 'dataUnsisDesc'),
      tech: ["React", "Node.js", "Base de Datos"],
      image: null,
      gradient: "bg-gradient-to-br from-accent/40 via-background to-primary/30"
    }
  ];

  const inProgressProjects = [
    {
      title: "Punto de Venta",
      description: t('projects', 'puntoVentaDesc'),
      tech: ["Wails", "React", "Go"],
      gradient: "bg-gradient-to-br from-secondary/10 via-background to-accent/10"
    },
    {
      title: "Steamtool (Provisional)",
      description: t('projects', 'steamtoolDesc'),
      tech: ["React", "Express", "NoSQL"],
      gradient: "bg-gradient-to-br from-primary/10 via-background to-secondary/10"
    },
    {
      title: "SpyciApp",
      description: t('projects', 'spyciAppDesc'),
      tech: ["Kotlin", "Android Studio"],
      gradient: "bg-gradient-to-br from-accent/10 via-background to-primary/10"
    }
  ];

  return (
    <Section id="projects" className="py-32">
      <div className="mb-16">
        <h3 className="text-primary font-retro text-sm tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
          <span className="w-8 h-px bg-primary inline-block"></span> 03 // Work
        </h3>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
          {t('projects', 'title')}
        </h2>
      </div>

      <div className="space-y-32">
        {projects.map((project, idx) => (
          <div key={idx} className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${idx % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
            
            <div className={`lg:col-span-7 ${idx % 2 !== 0 ? 'lg:col-start-6' : 'lg:col-start-1'}`}>
              <ImageBlock 
                src={project.image} 
                alt={project.title} 
                aspectRatio="video" 
                fallbackGradient={project.gradient}
                className="w-full"
              />
            </div>

            <motion.div 
              initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`lg:col-span-5 flex flex-col justify-center ${idx % 2 !== 0 ? 'lg:col-start-1 lg:row-start-1' : ''}`}
            >
              <h4 className="text-5xl sm:text-6xl font-display font-black text-transparent bg-clip-text bg-gradient-to-b from-foreground to-foreground/40 mb-6">
                {project.title}
              </h4>
              
              <div className="glass p-6 rounded-[1.5rem] mb-6 relative z-10 lg:-ml-12 border-l-4 border-primary">
                <p className="font-sans text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3 mb-8">
                {project.tech.map((tech, i) => (
                  <span key={i} className="font-retro text-[10px] sm:text-xs tracking-widest text-accent uppercase font-bold">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-6">
                <a href="#" className="flex items-center gap-2 font-sans font-medium hover:text-primary transition-colors">
                  <Code2 size={20} /> {t('projects', 'code')}
                </a>
                <a href="#" className="flex items-center gap-2 font-sans font-medium hover:text-secondary transition-colors">
                  <ExternalLink size={20} /> {t('projects', 'liveDemo')}
                </a>
              </div>
            </motion.div>
            
          </div>
        ))}
      </div>

      <div className="mb-16 mt-32 border-t border-white/5 pt-16">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-12">
          {t('projects', 'inProgress')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {inProgressProjects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`p-8 rounded-[1.5rem] relative overflow-hidden group border border-white/5 ${project.gradient}`}
            >
              <div className="relative z-10 flex flex-col h-full">
                <h4 className="text-2xl font-display font-bold text-foreground mb-4">
                  {project.title}
                </h4>
                <p className="font-sans text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="font-retro text-[10px] tracking-widest text-accent uppercase font-bold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
