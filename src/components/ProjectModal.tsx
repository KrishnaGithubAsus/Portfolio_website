import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { HERITAGE_THEMES, type HeritageThemeId } from '../data/heritageThemes';
import { ProjectVisualDiagram } from './ProjectVisualDiagram';

interface ProjectModalProps {
  project: ProjectItem | null;
  themeId: HeritageThemeId;
  onClose: () => void;
}

export function ProjectModal({ project, themeId, onClose }: ProjectModalProps) {
  const theme = HERITAGE_THEMES[themeId];

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[55] bg-black/75 flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scaleY: 0.18, y: -16 }}
            animate={{ opacity: 1, scaleY: 1, y: 0 }}
            exit={{ opacity: 0, scaleY: 0.25, y: -12 }}
            transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top center' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[88vh] flex flex-col"
          >
            {/* Top Ancient Scroll Roller */}
            <div className="flex items-center shrink-0">
              <div className="w-3 h-6 rounded-l-full bg-[var(--color-gold)] shrink-0" />
              <div className="h-4 flex-1 rounded-sm bg-gradient-to-b from-[#3a2d1f] via-[#211810] to-[#120d08] border-y border-[var(--color-gold)]/45" />
              <div className="w-3 h-6 rounded-r-full bg-[var(--color-gold)] shrink-0" />
            </div>

            {/* Parchment Content */}
            <div className="mx-2 ancient-scroll-surface border-x border-[var(--scroll-border)] p-6 md:p-8 overflow-y-auto">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div
                    aria-hidden="true"
                    className="w-9 h-9 rounded-md border-2 border-[var(--color-accent)] flex items-center justify-center font-display text-sm font-semibold text-[var(--color-accent)] shrink-0 mt-0.5"
                  >
                    {theme.sealMark}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[var(--scroll-muted)] tabular-nums">
                      <span className="text-[var(--color-accent)] font-medium">{project.index}</span>
                      <span aria-hidden="true">/</span>
                      <span>{project.category}</span>
                      {project.status && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--color-gold)] font-medium">{project.status}</span>
                        </>
                      )}
                    </div>
                    <h3
                      id="project-modal-title"
                      className="mt-1.5 font-display text-2xl md:text-3xl font-semibold tracking-tight text-[var(--scroll-ink)]"
                    >
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--scroll-muted)]">{project.subtitle}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project scroll"
                  className="w-9 h-9 rounded-lg border border-[var(--scroll-border)] flex items-center justify-center text-[var(--scroll-muted)] hover:text-[var(--scroll-ink)] hover:border-[var(--color-accent)] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Animated 2D Architecture Visual */}
              <div className="mt-5 p-3 rounded-xl border border-[var(--scroll-border)] bg-[var(--bg-canvas)]/75">
                <ProjectVisualDiagram projectId={project.id} />
              </div>

              {/* Scannable Key Points with Magical Ink Stagger */}
              <ul className="mt-6 space-y-3">
                {project.highlights.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="magical-ink-word flex items-start gap-3 text-sm leading-relaxed text-[var(--scroll-ink)]"
                    style={{ animationDelay: `${120 + idx * 90}ms` }}
                  >
                    <span className="font-mono text-xs text-[var(--color-accent)] mt-0.5 tabular-nums shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-5 border-t border-[var(--scroll-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-[var(--scroll-muted)] font-mono">
                  {project.stack.join(' · ')}
                </div>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white accent-gradient-cta rounded-lg hover:opacity-92 transition-opacity whitespace-nowrap shrink-0"
                >
                  <span>Open on GitHub</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Bottom Ancient Scroll Roller */}
            <div className="flex items-center shrink-0">
              <div className="w-3 h-6 rounded-l-full bg-[var(--color-gold)] shrink-0" />
              <div className="h-4 flex-1 rounded-sm bg-gradient-to-b from-[#3a2d1f] via-[#211810] to-[#120d08] border-y border-[var(--color-gold)]/45" />
              <div className="w-3 h-6 rounded-r-full bg-[var(--color-gold)] shrink-0" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
