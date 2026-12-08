import { ArrowUpRight } from 'lucide-react';
import { PROFILE, RESUME_PDF_URL } from '../data/portfolioData';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const navItems = [
    { label: 'Scroll', id: 'about' },
    { label: 'Work', id: 'work' },
    { label: 'Research', id: 'research' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg-canvas)]/92 border-b border-[var(--border-hairline)] transition-colors duration-200">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('top');
          }}
          className="font-display text-lg font-semibold tracking-tight text-[var(--text-ink)] whitespace-nowrap shrink-0 hover:text-[var(--color-accent)] transition-colors"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-secondary)]"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
              }}
              className="nav-link-underline hover:text-[var(--text-ink)] transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center shrink-0">
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white accent-gradient-cta hover:opacity-92 rounded-lg transition-opacity duration-200 whitespace-nowrap shrink-0"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
