import React from 'react';

export function SectionHeader({ index, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-2.5 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-accent">
        <span className="h-2 w-2 bg-accent" aria-hidden="true" />
        <span>{index}</span>
        <span className="h-px w-10 bg-border" aria-hidden="true" />
      </div>
      <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
