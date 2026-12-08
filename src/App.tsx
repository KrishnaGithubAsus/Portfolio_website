import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import {
  PROFILE,
  RESUME_PDF_URL,
  type ProjectItem,
} from './data/portfolioData';
import {
  HERITAGE_THEMES,
  type ColorMode,
  type HeritageThemeId,
} from './data/heritageThemes';
import { soundEngine } from './utils/soundEngine';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { HeritageBackdrop } from './components/HeritageBackdrop';
import { HeroScene3D } from './components/HeroScene3D';
import { PortraitFrame } from './components/PortraitFrame';
import { AncientScrollSection } from './components/AncientScrollSection';
import { HorizontalProjectsSection } from './components/HorizontalProjectsSection';
import { StackAndPublicationsSection } from './components/StackAndPublicationsSection';
import { ProjectModal } from './components/ProjectModal';
import { ContactSection } from './components/ContactSection';
import { StudioDock } from './components/StudioDock';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  // Dark theme as default + Japanese Art heritage as default
  const [colorMode, setColorMode] = useState<ColorMode>('dark');
  const [themeId, setThemeId] = useState<HeritageThemeId>('japanese');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (colorMode === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    html.setAttribute('data-heritage', themeId);
  }, [colorMode, themeId]);

  useEffect(() => {
    return () => {
      soundEngine.dispose();
    };
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-scroll-plaque]',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#research',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    soundEngine.playTap();
    if (sectionId === 'top') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectTheme = (nextId: HeritageThemeId) => {
    setThemeId(nextId);
    soundEngine.setTheme(nextId);
  };

  const handleToggleColorMode = () => {
    soundEngine.playTap();
    setColorMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next, themeId);
  };

  const handleOpenProject = (project: ProjectItem) => {
    soundEngine.playParchmentUnfurl();
    setSelectedProject(project);
  };

  const activeTheme = HERITAGE_THEMES[themeId];

  return (
    <div
      id="top"
      ref={rootRef}
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-ink)] transition-colors duration-300"
    >
      {/* Fixed Minimal Top Scroll Progress Indicator (--color-accent) */}
      <ScrollProgressBar />

      {/* Clean 3-Zone Top Bar */}
      <Navbar onNavigate={handleNavigate} />

      <main>
        {/* =====================================================================
            HERO (Z-INDEX STICKY BASE LAYER — NEXT SECTION GLIDES OVER IT!)
           ===================================================================== */}
        <section className="relative lg:sticky lg:top-16 z-10 bg-[var(--bg-canvas)] min-h-[calc(100vh-4rem)] flex flex-col justify-between overflow-hidden">
          <HeritageBackdrop themeId={themeId} colorMode={colorMode} variant="hero" section="hero" />

          <div className="max-w-[1200px] w-full mx-auto px-6 md:px-10 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center py-12 lg:py-0 relative z-10">
            {/* Left Column: Clean Portrait, Name, Role & Focus */}
            <div className="lg:col-span-6 flex flex-col items-start justify-center">
              <PortraitFrame />

              <h1 className="mt-8 font-display text-[clamp(3.1rem,6.5vw,5.4rem)] font-semibold tracking-[-0.035em] leading-[0.98] text-[var(--text-ink)]">
                {PROFILE.name}
              </h1>

              <p className="mt-5 font-display text-2xl md:text-3xl font-medium tracking-[-0.02em] text-[var(--color-accent)]">
                {PROFILE.role}
              </p>

              <p className="mt-3 text-base text-[var(--text-secondary)] max-w-md">
                {PROFILE.focusLine}.
              </p>
            </div>

            {/* Right Column: Interactive Three.js 3D Sculpture */}
            <div className="lg:col-span-6 w-full h-[380px] sm:h-[460px] lg:h-[580px] relative">
              <HeroScene3D themeId={themeId} colorMode={colorMode} />
            </div>
          </div>

          {/* Minimal Symbol-Only Downward Scroll Trigger (Zero 'Unfurl' Text) */}
          <div className="max-w-[1200px] w-full mx-auto px-6 md:px-10 pb-8 flex items-center justify-between relative z-10">
            <button
              type="button"
              onClick={() => handleNavigate('about')}
              aria-label="Scroll to next section"
              title="Scroll down"
              className="w-10 h-10 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/85 flex items-center justify-center text-[var(--color-accent)] hover:border-[var(--color-accent)] transition-colors cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </button>

            <span className="text-xs font-mono text-[var(--text-secondary)] hidden sm:inline">
              {activeTheme.name} · {activeTheme.tradition}
            </span>
          </div>

          <div className="h-[2px] w-full accent-gradient-bar relative z-10" aria-hidden="true" />
        </section>

        {/* =====================================================================
            01. ANCIENT SCROLL (Z-20 LAYER GLIDING OVER STICKY HERO!)
           ===================================================================== */}
        <AncientScrollSection themeId={themeId} colorMode={colorMode} />

        {/* =====================================================================
            02. SELECTED WORK (Z-30 VERTICAL WHEEL -> HORIZONTAL GALLERY TRACK!)
           ===================================================================== */}
        <HorizontalProjectsSection
          themeId={themeId}
          colorMode={colorMode}
          onOpenProject={handleOpenProject}
        />

        {/* =====================================================================
            03. INTERACTIVE STACK & PUBLICATIONS (Z-40 GLASS EXHIBITION!)
           ===================================================================== */}
        <StackAndPublicationsSection themeId={themeId} colorMode={colorMode} />

        {/* =====================================================================
            04. CONNECT & BUILD TOGETHER (Z-40 GLASS ACTION HUB!)
           ===================================================================== */}
        <ContactSection themeId={themeId} colorMode={colorMode} />
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] pb-20">
        <div className="max-w-[1200px] mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {activeTheme.name} Edition
          </p>
          <div className="flex items-center gap-6">
            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-accent)] transition-colors"
            >
              Resume PDF
            </a>
            <button
              type="button"
              onClick={() => handleNavigate('top')}
              className="hover:text-[var(--text-ink)] transition-colors cursor-pointer"
            >
              Back to top
            </button>
          </div>
        </div>
      </footer>

      {/* Collapsible Bottom Studio Dock */}
      <StudioDock
        themeId={themeId}
        colorMode={colorMode}
        soundEnabled={soundEnabled}
        onSelectTheme={handleSelectTheme}
        onToggleColorMode={handleToggleColorMode}
        onToggleSound={handleToggleSound}
      />

      {/* Unfurling Ancient Scroll Project Dossier Modal */}
      <ProjectModal
        project={selectedProject}
        themeId={themeId}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
