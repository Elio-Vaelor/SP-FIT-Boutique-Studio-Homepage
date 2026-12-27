import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioData';

interface HeaderProps {
  activeSection: string;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#programs', id: 'programs', label: 'Training Programs' },
  { href: '#results', id: 'results', label: 'Results' },
  { href: '#studio', id: 'studio', label: 'Studio' },
  { href: '#location', id: 'location', label: 'Location' },
];

export function Header({ activeSection, onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-obsidian/95 backdrop-blur-sm text-dark-on-surface border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element display wordmark */}
        <a
          href="#top"
          className="font-headline text-[22px] leading-none font-semibold tracking-tight text-dark-on-surface whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne rounded-xs"
        >
          {STUDIO_INFO.brand}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`text-sm tracking-wide whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 ${
                  isActive
                    ? 'text-champagne-light border-champagne'
                    : 'text-dark-on-surface-variant border-transparent hover:text-dark-on-surface hover:border-dark-outline-variant'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 bg-champagne text-on-champagne text-sm tracking-wide rounded-xs transition-colors duration-150 hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Free Consultation
          </button>

          <button
            type="button"
            onClick={onOpenBooking}
            className="sm:hidden inline-flex items-center justify-center px-4 py-2 bg-champagne text-on-champagne text-xs tracking-wide rounded-xs transition-colors duration-150 hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Session
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-dark-outline-variant text-dark-on-surface rounded-xs hover:bg-dark-surface-container-low transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-champagne cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-dark-surface-container-low border-t border-dark-outline-variant px-6 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleNavClick}
                className={`text-sm tracking-wide py-1 transition-colors duration-150 ${
                  activeSection === link.id
                    ? 'text-champagne-light'
                    : 'text-dark-on-surface hover:text-champagne-light'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
