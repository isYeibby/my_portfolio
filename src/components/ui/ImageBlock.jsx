import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function ImageBlock({ src, alt, aspectRatio = "video", className, fallbackGradient }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn(
        "relative overflow-hidden rounded-[1.5rem] border border-muted/20 shadow-2xl group",
        aspectRatio === "video" ? "aspect-video" : "aspect-square",
        className
      )}
    >
      {src ? (
        <img 
          src={src} 
          alt={alt} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className={cn("w-full h-full", fallbackGradient || "bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20")} />
      )}
      
      {/* Scanline overlay for image to give it that retro CRT vibe */}
      <div className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-10 bg-noise" />
      <div className="absolute inset-0 pointer-events-none scanlines opacity-30" />
    </motion.div>
  );
}
