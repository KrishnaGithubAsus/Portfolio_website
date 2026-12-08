import { useState } from 'react';
import { ChevronDown, ChevronUp, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import {
  HERITAGE_THEME_LIST,
  type ColorMode,
  type HeritageThemeId,
} from '../data/heritageThemes';

interface StudioDockProps {
  themeId: HeritageThemeId;
  colorMode: ColorMode;
  soundEnabled: boolean;
  onSelectTheme: (id: HeritageThemeId) => void;
  onToggleColorMode: () => void;
  onToggleSound: () => void;
}

function HeritageEmblem({ id }: { id: HeritageThemeId }) {
  switch (id) {
    case 'japanese':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <path d="M2 5h12M4 5v8M12 5v8M3 8h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'indian':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <path d="M8 2.5C6.2 5.2 6.2 8.2 8 11.5C9.8 8.2 9.8 5.2 8 2.5ZM3 10.5C5 9.5 6.5 10.2 8 12.2C9.5 10.2 11 9.5 13 10.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'egyptian':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.35" fill="none" />
          <path d="M1.5 8h2.5M12 8h2.5M8 2.5v1.5M8 12v1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case 'european':
      return (
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
          <circle cx="8" cy="8" r="5.2" stroke="currentColor" strokeWidth="1.2" fill="none" />
          <path d="M8 2.8L11.2 11.8L4.8 11.8Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
        </svg>
      );
  }
}

export function StudioDock({
  themeId,
  colorMode,
  soundEnabled,
  onSelectTheme,
  onToggleColorMode,
  onToggleSound,
}: StudioDockProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      aria-label="Art theme and sound controls"
      className="fixed bottom-3.5 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center max-w-[94vw]"
    >
      {/* Collapse / Expand Handle */}
      <button
        type="button"
        onClick={() => setCollapsed((c) => !c)}
        aria-expanded={!collapsed}
        className="mb-1 inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-mono rounded-t-lg border border-b-0 border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-muted)] hover:text-[var(--text-ink)] transition-colors cursor-pointer"
      >
        {collapsed ? (
          <>
            <ChevronUp className="w-3 h-3" aria-hidden="true" />
            <span>Themes &amp; Sound</span>
          </>
        ) : (
          <>
            <ChevronDown className="w-3 h-3" aria-hidden="true" />
            <span>Hide</span>
          </>
        )}
      </button>

      {!collapsed && (
        <div className="flex items-center gap-1.5 sm:gap-2 px-2.5 py-2 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-elevated)] shadow-2xl overflow-x-auto max-w-full">
          {/* 4 Cultural Heritage Art Selectors */}
          <div className="flex items-center gap-1" role="group" aria-label="Cultural art theme">
            {HERITAGE_THEME_LIST.map((item) => {
              const active = item.id === themeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTheme(item.id)}
                  aria-pressed={active}
                  title={`${item.name} — ${item.tradition}`}
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--color-accent)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-surface)]'
                  }`}
                >
                  <HeritageEmblem id={item.id} />
                  <span>{item.shortLabel}</span>
                </button>
              );
            })}
          </div>

          <div className="w-px h-5 bg-[var(--border-hairline)] shrink-0" aria-hidden="true" />

          {/* Dark / Light Mode Switch */}
          <button
            type="button"
            onClick={onToggleColorMode}
            aria-label={colorMode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={colorMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-xl text-[var(--text-secondary)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-surface)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {colorMode === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-[var(--color-gold)]" aria-hidden="true" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{colorMode === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          {/* Ambient & Scroll Sound Switch */}
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute ambient soundscape' : 'Enable ambient soundscape'}
            title={soundEnabled ? 'Mute soundscape' : 'Enable cultural ambient sound & scroll SFX'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              soundEnabled
                ? 'bg-[var(--color-accent-4)] text-[var(--color-accent)] border border-[var(--color-accent)]/40'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-surface)]'
            }`}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
                  <span className="w-[2px] h-full bg-[var(--color-accent)] audio-eq-bar" />
                  <span
                    className="w-[2px] h-full bg-[var(--color-accent)] audio-eq-bar"
                    style={{ animationDelay: '220ms' }}
                  />
                  <span
                    className="w-[2px] h-full bg-[var(--color-accent)] audio-eq-bar"
                    style={{ animationDelay: '440ms' }}
                  />
                </span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Sound</span>
              </>
            )}
          </button>
        </div>
      )}
    </aside>
  );
}
