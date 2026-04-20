import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';
import { ImageBlock } from '../components/ui/ImageBlock';
import { ExternalLink, Code2 } from 'lucide-react';

const projects = [
  {
    title: "ANDROMEDA//OS",
    description: "Una interfaz de sistema operativo futurista basada en la web. Diseño editorial, minimalista y estético inspirado en interfaces sci-fi.",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
    image: null, // Fallback to gradient
    gradient: "bg-gradient-to-br from-primary/40 via-background to-secondary/20"
  },
  {
    title: "VibeSync",
    description: "Plataforma de visualización musical integrada con Spotify Web API. Experiencia inmersiva con análisis de audio en tiempo real.",
    tech: ["React", "Spotify API", "Node.js", "Express"],
    image: null,
    gradient: "bg-gradient-to-br from-accent/40 via-background to-primary/30"
  }
];

export function Projects() {
  return (
    <Section id="projects" className="py-32">
      <div className="mb-16">
        <h3 className="text-primary font-retro text-sm tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
          <span className="w-8 h-px bg-primary inline-block"></span> 03 // Work
        </h3>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
          Proyectos Destacados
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
                  <Code2 size={20} /> Code
                </a>
                <a href="#" className="flex items-center gap-2 font-sans font-medium hover:text-secondary transition-colors">
                  <ExternalLink size={20} /> Live Demo
                </a>
              </div>
            </motion.div>
            
          </div>
        ))}
      </div>
    </Section>
  );
}
