import React from 'react';

export function SectionHeader({ index, title, subtitle }) {
  return (
    <div className="mb-10 max-w-2xl">
      <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted-foreground">
        <span>{index}</span>
        <span className="h-px w-8 bg-border" aria-hidden="true" />
      </div>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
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
