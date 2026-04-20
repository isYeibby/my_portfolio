import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '../components/ui/Section';

const skillsData = [
  {
    category: "Herramientas",
    items: ["Figma", "Docker", "Git", "Jira"],
    color: "text-primary",
    bgClass: "bg-primary"
  },
  {
    category: "Stack",
    items: ["React", "Vue", "HTML", "CSS", "Java", "Kotlin", "Node", "Express", "FastAPI", "Python", "Postgres", "MongoDB", "Firebase"],
    color: "text-secondary",
    bgClass: "bg-secondary"
  },
  {
    category: "Aprendiendo",
    items: ["Go", "Wails", "MCP"],
    color: "text-accent",
    bgClass: "bg-accent"
  }
];

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300 } }
  };

  return (
    <Section id="skills">
      <div className="mb-16">
        <h3 className="text-primary font-retro text-sm tracking-[0.2em] uppercase mb-4 flex items-center gap-2">
          <span className="w-8 h-px bg-primary inline-block"></span> 02 // Skills
        </h3>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground">
          Arsenal Tecnológico
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {skillsData.map((group, idx) => (
          <div key={idx} className="glass p-8 rounded-[2rem] border-muted/20 relative overflow-hidden shadow-xl">
            {/* Subtle background glow based on category color */}
            <div className={`absolute -top-10 -right-10 w-48 h-48 rounded-full blur-3xl opacity-[0.08] ${group.bgClass}`} />
            
            <h4 className={`text-xl font-retro tracking-widest uppercase mb-8 ${group.color}`}>
              {group.category}
            </h4>
            
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="flex flex-wrap gap-3"
            >
              {group.items.map((skill, i) => (
                <motion.span 
                  key={i}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-4 py-2 rounded-xl bg-card border border-muted/50 font-sans text-sm text-foreground hover:border-white/30 transition-colors shadow-sm"
                >
                  {skill}
                </motion.span>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </Section>
  );
}
