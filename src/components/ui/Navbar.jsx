import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../context/useLanguage';

const THEMES = [
  { id: 'light', label: 'Latte', swatch: '#EFF1F5', ring: '#1E66F5' },
  { id: 'dark-blue', label: 'Slate', swatch: '#262B3D', ring: '#7AA2F7' },
  { id: 'dark-plum', label: 'Plum', swatch: '#291F30', ring: '#F43F6E' },
];

export function Navbar({ theme, setTheme }) {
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
    <header className="sticky top-0 z-40 w-full border-b border-border bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-6">
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 font-display text-sm font-bold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          <span className="h-2.5 w-2.5 bg-accent" aria-hidden="true" />
          <span>Yhosmar Beltrán</span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Selector de los 3 temas del sistema personal: Latte / Slate / Plum */}
          <div
            role="group"
            aria-label={nav.toggleTheme}
            className="inline-flex items-center border border-border bg-background p-0.5"
          >
            {THEMES.map((item) => {
              const active = theme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTheme(item.id)}
                  aria-pressed={active}
                  title={item.label}
                  className={
                    active
                      ? 'inline-flex items-center gap-1.5 bg-surface px-2 py-1 font-mono text-[11px] font-medium text-foreground shadow-sm'
                      : 'inline-flex items-center gap-1.5 px-2 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:text-foreground'
                  }
                >
                  <span
                    className="h-2.5 w-2.5 shrink-0 border"
                    style={{ backgroundColor: item.swatch, borderColor: item.ring }}
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={nav.toggleLang}
            className="inline-flex h-8 items-center justify-center border border-border bg-background px-2.5 font-mono text-xs font-medium uppercase text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            {language === 'es' ? 'EN' : 'ES'}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={nav.toggleMenu}
            className="inline-flex h-8 w-8 items-center justify-center border border-border bg-background text-foreground transition-colors hover:border-accent md:hidden"
          >
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Móvil"
          className="border-t border-border bg-surface px-6 py-4 md:hidden"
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
