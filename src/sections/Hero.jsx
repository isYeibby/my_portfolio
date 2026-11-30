import React from 'react';
import { ArrowDownRight, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Section } from '../components/ui/Section';
import heroImage from '../assets/hero.jpg';
import { useLanguage } from '../context/useLanguage';

export function Hero() {
  const { content } = useLanguage();
  const { hero } = content;

  return (
    <Section id="hero" className="pt-14 pb-16 md:pt-24 md:pb-24">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted-foreground">
            <span
              className="h-1.5 w-1.5 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            <span>{hero.status}</span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>

          <p className="mt-3 font-mono text-xs uppercase tracking-wider text-muted-foreground sm:text-sm">
            {hero.role}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {hero.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
            >
              {hero.ctaProjects}
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>

            <a
              href="mailto:yohanfrecss@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Mail size={15} aria-hidden="true" />
              {hero.ctaContact}
            </a>

            <div className="ml-0 flex items-center gap-2 sm:ml-2">
              <a
                href="https://github.com/isYeibby"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub isYeibby"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <FaGithub size={17} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/yeibby"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn yeibby"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <FaLinkedin size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-6 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={14} aria-hidden="true" />
              {hero.location}
            </span>
            <span className="font-mono">github.com/isYeibby</span>
            <span className="font-mono">yohanfrecss@gmail.com</span>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="mx-auto max-w-xs overflow-hidden rounded-xl border border-border bg-surface lg:ml-auto lg:mr-0">
            <div className="aspect-[4/5] w-full overflow-hidden bg-muted">
              <img
                src={heroImage}
                alt={hero.portraitAlt}
                className="h-full w-full scale-[1.12] object-cover object-[50%_75%] grayscale contrast-[1.04]"
              />
            </div>
            <div className="grid grid-cols-2 divide-x divide-border border-t border-border px-4 py-3 text-xs">
              <div className="pr-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {hero.metaRoleLabel}
                </p>
                <p className="mt-0.5 font-medium text-foreground">
                  {hero.metaRoleValue}
                </p>
              </div>
              <div className="pl-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {hero.metaBaseLabel}
                </p>
                <p className="mt-0.5 font-medium text-foreground">
                  {hero.metaBaseValue}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
