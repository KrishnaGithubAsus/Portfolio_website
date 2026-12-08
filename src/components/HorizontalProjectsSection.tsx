import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import type { ColorMode, HeritageThemeId } from '../data/heritageThemes';
import { soundEngine } from '../utils/soundEngine';
import { HeritageBackdrop } from './HeritageBackdrop';
import { ProjectVisualDiagram } from './ProjectVisualDiagram';

gsap.registerPlugin(ScrollTrigger);

const PROJECT_FILTERS = ['All', 'LLM & RAG', 'Full-Stack', 'Machine Learning'] as const;
type ProjectFilter = (typeof PROJECT_FILTERS)[number];

interface HorizontalProjectsSectionProps {
  themeId: HeritageThemeId;
  colorMode: ColorMode;
  onOpenProject: (project: ProjectItem) => void;
}

export function HorizontalProjectsSection({
  themeId,
  colorMode,
  onOpenProject,
}: HorizontalProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const getScrollDistance = () => {
        const overflow = track.scrollWidth - viewport.clientWidth;
        return Math.max(overflow, 0);
      };

      const distance = getScrollDistance();
      gsap.set(track, { x: 0 });

      if (distance <= 20) {
        triggerRef.current = null;
        return;
      }

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 0.85,
          start: 'top top',
          end: () => `+=${Math.max(getScrollDistance(), 240)}`,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      triggerRef.current = tween.scrollTrigger ?? null;

      return () => {
        triggerRef.current = null;
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    ScrollTrigger.refresh();

    return () => {
      mm.revert();
    };
  }, [filteredProjects.length]);

  const handleStepScroll = (direction: -1 | 1) => {
    soundEngine.playTap();
    const st = triggerRef.current;
    if (st && window.innerWidth >= 1024) {
      const span = st.end - st.start;
      const step = Math.max(span / Math.max(filteredProjects.length - 1, 1), 240);
      const targetY = Math.min(Math.max(window.scrollY + direction * step, st.start), st.end);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    if (viewportRef.current) {
      viewportRef.current.scrollBy({
        left: direction * 340,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-30 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden min-h-screen flex flex-col justify-center shadow-[0_-24px_60px_rgba(0,0,0,0.45)]"
    >
      {/* Unique Per-Section Animated Vector Art + Floating Ancient Scripts */}
      <HeritageBackdrop themeId={themeId} colorMode={colorMode} variant="gallery" section="projects" />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 md:px-10 py-16 lg:py-12 flex flex-col justify-center">
        {/* Header & Interactive Domain Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[var(--border-hairline)]">
          <div>
            <p className="text-xs font-mono text-[var(--color-accent)] tabular-nums">
              02. Systems
            </p>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-[var(--text-ink)]">
              Selected Work
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 glass-card rounded-xl"
              role="tablist"
              aria-label="Filter projects by domain"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      soundEngine.playTap();
                      setActiveFilter(filter);
                    }}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[var(--color-accent)] text-white'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleStepScroll(-1)}
                aria-label="Previous project"
                className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-[var(--text-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStepScroll(1)}
                aria-label="Next project"
                className="w-9 h-9 rounded-xl glass-card flex items-center justify-center text-[var(--text-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Gallery Track (zero visible horizontal scrollbar or track bar) */}
        <div
          ref={viewportRef}
          className="mt-8 overflow-x-auto lg:overflow-hidden no-scrollbar snap-x snap-mandatory lg:snap-none"
        >
          <div
            ref={trackRef}
            className="flex flex-nowrap gap-6 w-max pr-6 lg:pr-16 will-change-transform"
          >
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group snap-start shrink-0 w-[84vw] sm:w-[430px] lg:w-[460px] rounded-2xl glass-panel hover:border-[var(--color-accent)] transition-colors duration-200 overflow-hidden flex flex-col justify-between"
              >
                {/* Preserved 2D Animated Engineering Architecture Visual */}
                <button
                  type="button"
                  onClick={() => onOpenProject(project)}
                  className="w-full text-left p-5 pb-3 bg-black/[0.14] dark:bg-black/[0.3] border-b border-[var(--border-hairline)] cursor-pointer focus-visible:outline-none"
                  aria-label={`Open ${project.title} scroll details`}
                >
                  <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)] tabular-nums mb-2">
                    <span>
                      <span className="text-[var(--color-accent)]">{project.index}</span> / {project.category}
                    </span>
                    {project.status && (
                      <span className="text-[var(--color-gold)]">{project.status}</span>
                    )}
                  </div>
                  <ProjectVisualDiagram projectId={project.id} />
                </button>

                {/* Preserved Concise Project Footer */}
                <div className="p-5 flex flex-col justify-between gap-4 flex-1">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl md:text-2xl font-semibold tracking-tight text-[var(--text-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="text-left cursor-pointer"
                        >
                          {project.title}
                        </button>
                      </h3>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundEngine.playTap()}
                        aria-label={`Open ${project.title} on GitHub`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--border-hairline)]">
                    <span className="text-xs font-mono text-[var(--text-muted)] truncate">
                      {project.stack.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-accent)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Inspect</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
