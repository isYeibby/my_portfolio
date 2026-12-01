import React from 'react';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/useLanguage';

const ACCENT_RAILS = [
  'border-l-accent',
  'border-l-violet',
  'border-l-frieren',
];

export function Experience() {
  const { content } = useLanguage();
  const { experience } = content;

  return (
    <Section id="experience" className="border-t border-border">
      <SectionHeader
        index={experience.index}
        title={experience.title}
        subtitle={experience.subtitle}
      />

      <div className="divide-y divide-border border border-border bg-surface">
        {experience.items.map((item, idx) => (
          <article
            key={item.role}
            className={`grid grid-cols-1 gap-4 border-l-2 p-6 md:grid-cols-12 md:gap-8 md:p-8 ${
              ACCENT_RAILS[idx % ACCENT_RAILS.length]
            }`}
          >
            <div className="md:col-span-3">
              <p className="font-mono text-xs text-muted-foreground">
                {item.period}
              </p>
              <span className="mt-2 inline-block border border-border bg-background px-2 py-0.5 font-mono text-[11px] font-medium text-foreground">
                {item.badge}
              </span>
            </div>

            <div className="md:col-span-9">
              <h3 className="font-display text-lg font-bold text-foreground">
                {item.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-accent">
                {item.org}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground/90"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent/70"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
