import React, { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Section } from '../components/ui/Section';
import { SectionHeader } from '../components/ui/SectionHeader';
import { useLanguage } from '../context/useLanguage';

const EMAIL = 'yohanfrecss@gmail.com';

export function Contact() {
  const { content } = useLanguage();
  const { contact } = content;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Section id="contact" className="border-t border-border">
      <SectionHeader index={contact.index} title={contact.title} />

      <div className="relative border border-border border-l-2 border-l-accent bg-surface p-6 md:p-10">
        <div className="max-w-2xl">
          <h3 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {contact.heading}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {contact.description}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            <Mail size={15} aria-hidden="true" />
            {contact.emailCta}
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2.5 font-mono text-xs text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {copied ? (
              <>
                <Check size={14} className="text-frieren" aria-hidden="true" />
                {contact.copied}
              </>
            ) : (
              <>
                <Copy size={14} aria-hidden="true" />
                {EMAIL}
              </>
            )}
          </button>

          <a
            href="https://www.linkedin.com/in/yeibby"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <FaLinkedin size={15} aria-hidden="true" />
            LinkedIn
          </a>

          <a
            href="https://github.com/isYeibby"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <FaGithub size={15} aria-hidden="true" />
            GitHub
          </a>
        </div>
      </div>
    </Section>
  );
}
