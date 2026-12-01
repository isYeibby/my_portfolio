import React, { useState } from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/useLanguage';

const CATEGORY_BORDER = {
  infra: 'border-t-accent',
  fullstack: 'border-t-violet',
  mobile: 'border-t-crimson',
};

export function Projects() {
  const { content } = useLanguage();
  const { projects } = content;
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleProjects =
    activeFilter === 'all'
      ? projects.items
      : projects.items.filter((item) => item.category === activeFilter);

  return (
    <Section id="projects" className="border-t border-border">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeader
          index={projects.index}
          title={projects.title}
          subtitle={projects.subtitle}
        />

        <div
          role="tablist"
          aria-label={projects.title}
          className="mb-10 inline-flex shrink-0 flex-wrap gap-1 border border-border bg-surface p-1 self-start lg:flex-nowrap lg:self-auto"
        >
          {projects.filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={
                  isActive
                    ? 'whitespace-nowrap bg-accent px-3 py-1.5 font-mono text-xs font-medium text-accent-foreground transition-colors'
                    : 'whitespace-nowrap px-3 py-1.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:text-foreground'
                }
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {visibleProjects.length === 0 ? (
        <div
          role="status"
          className="border border-border bg-surface p-12 text-center text-sm text-muted-foreground"
        >
          {projects.emptyState}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`group flex flex-col border border-border border-t-2 bg-surface p-6 transition-colors hover:border-accent/60 ${
                CATEGORY_BORDER[project.category] || 'border-t-accent'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {project.categoryLabel} · {project.year}
                </span>
                <span className="border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-foreground">
                {project.title}
              </h3>

              <p className="mt-2.5 flex-grow text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tecnologías">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {project.repoUrl && (
                <div className="mt-5 border-t border-border pt-4">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent transition-colors hover:text-crimson"
                  >
                    <FolderGit2 size={14} aria-hidden="true" />
                    <span>{projects.codeLabel}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </Section>
  );
}
