import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function Section({ children, className, id }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn("min-h-screen py-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col justify-center", className)}
    >
      {children}
    </motion.section>
  );
}
