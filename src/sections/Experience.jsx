import React from 'react';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/useLanguage';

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

      <div className="divide-y divide-border rounded-xl border border-border bg-surface">
        {experience.items.map((item) => (
          <article
            key={item.role}
            className="grid grid-cols-1 gap-4 p-6 md:grid-cols-12 md:gap-8 md:p-8"
          >
            <div className="md:col-span-3">
              <p className="font-mono text-xs text-muted-foreground">
                {item.period}
              </p>
              <span className="mt-2 inline-block rounded-md border border-border bg-muted px-2 py-0.5 font-mono text-[11px] text-foreground">
                {item.badge}
              </span>
            </div>

            <div className="md:col-span-9">
              <h3 className="font-display text-lg font-semibold text-foreground">
                {item.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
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
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground"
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
