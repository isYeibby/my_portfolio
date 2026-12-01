import React from 'react';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/useLanguage';

const TOP_BARS = [
  'border-t-accent',
  'border-t-crimson',
  'border-t-violet',
  'border-t-frieren',
];

export function Skills() {
  const { content } = useLanguage();
  const { skills } = content;

  return (
    <Section id="skills" className="border-t border-border">
      <SectionHeader
        index={skills.index}
        title={skills.title}
        subtitle={skills.subtitle}
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skills.groups.map((group, idx) => (
          <div
            key={group.title}
            className={`border border-border border-t-2 bg-surface p-6 ${
              TOP_BARS[idx % TOP_BARS.length]
            }`}
          >
            <h3 className="border-b border-border pb-3 font-display text-sm font-bold tracking-tight text-foreground">
              {group.title}
            </h3>

            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="h-1 w-1 shrink-0 bg-border" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
