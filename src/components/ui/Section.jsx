import React from 'react';
import { cn } from '../../lib/utils';

export function Section({ children, className, id }) {
  return (
    <section
      id={id}
      className={cn(
        'mx-auto w-full max-w-5xl scroll-mt-20 px-6 py-16 md:py-24',
        className
      )}
    >
      {children}
    </section>
  );
}
