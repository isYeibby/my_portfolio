import React from 'react';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/useLanguage';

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
        {skills.groups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <h3 className="border-b border-border pb-3 font-display text-sm font-semibold tracking-tight text-foreground">
              {group.title}
            </h3>

            <ul className="mt-4 space-y-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="text-sm text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
