import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Award, Briefcase, Feather, GraduationCap, Sparkles } from 'lucide-react';
import { HERITAGE_THEMES, type ColorMode, type HeritageThemeId } from '../data/heritageThemes';
import { soundEngine } from '../utils/soundEngine';
import { HeritageBackdrop } from './HeritageBackdrop';

interface AncientScrollSectionProps {
  themeId: HeritageThemeId;
  colorMode: ColorMode;
}

const SCROLL_MANIFESTO =
  'Engineering LLM agents, offline RAG pipelines, and hybrid semantic search from first principles.';

const VISUAL_MILESTONES = [
  {
    icon: Briefcase,
    metric: 'Probus Smart Things',
    label: 'AI/ML Engineer Intern · 2026–Now',
  },
  {
    icon: Sparkles,
    metric: '2 Research Papers',
    label: 'IEEE ICIPTM & IIPEM · 2026',
  },
  {
    icon: Award,
    metric: '3rd Rank · Top 20',
    label: 'Kaggle ML & HackHaven 2.0 · AWS',
  },
  {
    icon: GraduationCap,
    metric: 'B.Tech CSE · 7.5',
    label: 'ABES Engineering College · 2027',
  },
];

export function AncientScrollSection({ themeId, colorMode }: AncientScrollSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [unfurled, setUnfurled] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const hasAutoPlayedRef = useRef(false);
  const theme = HERITAGE_THEMES[themeId];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAutoPlayedRef.current) {
            hasAutoPlayedRef.current = true;
            setUnfurled(true);
            soundEngine.playParchmentUnfurl();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleReplay = () => {
    setUnfurled(false);
    soundEngine.playParchmentUnfurl();
    window.setTimeout(() => {
      setReplayCount((c) => c + 1);
      setUnfurled(true);
    }, 180);
  };

  const words = SCROLL_MANIFESTO.split(' ');

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-20 py-24 md:py-32 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden shadow-[0_-24px_60px_rgba(0,0,0,0.45)]"
    >
      <HeritageBackdrop themeId={themeId} colorMode={colorMode} variant="gallery" section="scroll" />

      <div className="relative z-10 max-w-[1060px] mx-auto px-6 md:px-10">
        {/* Top Wooden / Obsidian Scroll Roller */}
        <div className="relative flex items-center justify-center">
          <div className="w-3.5 h-7 rounded-l-full bg-[var(--color-gold)] border border-black/30 shrink-0" />
          <div className="h-5 flex-1 rounded-sm bg-gradient-to-b from-[#3a2d1f] via-[#211810] to-[#120d08] border-y border-[var(--color-gold)]/45 shadow-md" />
          <div className="w-3.5 h-7 rounded-r-full bg-[var(--color-gold)] border border-black/30 shrink-0" />
        </div>

        {/* Unfurling Frosted Ancient Parchment Body */}
        <motion.div
          initial={false}
          animate={{
            scaleY: unfurled ? 1 : 0.08,
            opacity: unfurled ? 1 : 0.25,
          }}
          transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'top center' }}
          className="mx-3 md:mx-6 ancient-scroll-surface border-x border-[var(--scroll-border)] px-6 sm:px-10 md:px-14 py-10 md:py-14 relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 md:inset-4 border border-[var(--color-gold)]/28"
          />

          <div className="relative z-10 flex items-center justify-between gap-4 pb-7 border-b border-[var(--scroll-border)]">
            <div className="flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="w-10 h-10 rounded-md border-2 border-[var(--color-accent)] flex items-center justify-center font-display text-base font-semibold text-[var(--color-accent)] shrink-0"
              >
                {theme.sealMark}
              </div>
              <div>
                <p className="font-mono text-xs text-[var(--color-accent)]">
                  {theme.scrollHeading} · {theme.tradition}
                </p>
                <p className="text-xs text-[var(--scroll-muted)] mt-0.5">
                  Krishna Kumar · AI/ML Systems Engineer
                </p>
              </div>
            </div>

            {/* Clean Artisanal Quill Symbol Action */}
            <button
              type="button"
              onClick={handleReplay}
              aria-label="Inscribe scroll again"
              title="Inscribe scroll"
              className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-[var(--color-gold)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors shrink-0 cursor-pointer"
            >
              <Feather className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Magical Gilded Ink Text Reveal */}
          <div className="relative z-10 py-8 md:py-10">
            <h2
              key={`manifesto-${replayCount}-${themeId}`}
              className="font-display text-2xl sm:text-3xl md:text-[38px] font-medium leading-[1.24] tracking-[-0.02em] text-[var(--scroll-ink)]"
            >
              {words.map((word, idx) => (
                <span
                  key={`${idx}-${word}`}
                  className={unfurled ? 'magical-ink-word mr-[0.28em]' : 'opacity-0 mr-[0.28em]'}
                  style={{ animationDelay: `${140 + idx * 55}ms` }}
                >
                  {word}
                </span>
              ))}
            </h2>
          </div>

          {/* 4 Frosted Glass Milestone Tiles */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-[var(--scroll-border)]">
            {VISUAL_MILESTONES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.metric}
                  className={`p-4 rounded-xl glass-card ${
                    unfurled ? 'magical-ink-word' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${520 + idx * 90}ms` }}
                >
                  <Icon
                    className="w-4 h-4 text-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  <p className="mt-2.5 font-display text-base font-semibold text-[var(--scroll-ink)]">
                    {item.metric}
                  </p>
                  <p className="mt-1 text-xs text-[var(--scroll-muted)] leading-snug">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom Wooden / Obsidian Scroll Roller */}
        <div className="relative flex items-center justify-center">
          <div className="w-3.5 h-7 rounded-l-full bg-[var(--color-gold)] border border-black/30 shrink-0" />
          <div className="h-5 flex-1 rounded-sm bg-gradient-to-b from-[#3a2d1f] via-[#211810] to-[#120d08] border-y border-[var(--color-gold)]/45 shadow-md" />
          <div className="w-3.5 h-7 rounded-r-full bg-[var(--color-gold)] border border-black/30 shrink-0" />
        </div>
      </div>
    </section>
  );
}
