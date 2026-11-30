import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../../context/useLanguage';

export function Navbar({ isDark, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, toggleLanguage, content } = useLanguage();
  const { nav } = content;

  const links = [
    { href: '#experience', label: nav.experience },
    { href: '#projects', label: nav.projects },
    { href: '#skills', label: nav.skills },
    { href: '#contact', label: nav.contact },
  ];

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#hero"
          className="font-display text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          Yhosmar Beltrán
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={nav.toggleLang}
            className="inline-flex h-8 items-center justify-center rounded-md border border-border bg-surface px-2.5 font-mono text-xs font-medium uppercase text-foreground transition-colors hover:bg-muted"
          >
            {language === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={nav.toggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-muted"
          >
            {isDark ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={nav.toggleMenu}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-muted md:hidden"
          >
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Móvil"
          className="border-t border-border bg-background px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleNavClick}
                  className="block py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
