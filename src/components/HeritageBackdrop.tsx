import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { HERITAGE_THEMES, type ColorMode, type HeritageThemeId } from '../data/heritageThemes';
import { CulturalVectorStage, type SectionStage } from './CulturalVectorStage';

interface HeritageBackdropProps {
  themeId: HeritageThemeId;
  colorMode: ColorMode;
  variant?: 'hero' | 'gallery' | 'subtle';
  section?: SectionStage;
}

export function HeritageBackdrop({
  themeId,
  colorMode,
  variant = 'hero',
  section = 'hero',
}: HeritageBackdropProps) {
  const theme = HERITAGE_THEMES[themeId];
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});

  const imageSrc = variant === 'hero' ? theme.backdropImage : theme.galleryImage;
  const canShowImage = Boolean(imageSrc && !failedSrcs[imageSrc]);

  // Subtle, restrained background photo visibility so custom animated vectors & floating ancient scripts take center stage
  const imgOpacityClass =
    variant === 'hero'
      ? colorMode === 'dark'
        ? 'opacity-[0.22] saturate-[0.9]'
        : 'opacity-[0.11] saturate-[0.85]'
      : colorMode === 'dark'
        ? 'opacity-[0.15] saturate-[0.85]'
        : 'opacity-[0.08] saturate-[0.8]';

  const scrimGradient =
    variant === 'hero'
      ? colorMode === 'dark'
        ? 'linear-gradient(96deg, rgba(9,9,8,0.88) 0%, rgba(9,9,8,0.62) 48%, rgba(9,9,8,0.42) 100%)'
        : 'linear-gradient(96deg, rgba(250,249,245,0.92) 0%, rgba(250,249,245,0.74) 50%, rgba(250,249,245,0.54) 100%)'
      : colorMode === 'dark'
        ? 'linear-gradient(180deg, rgba(9,9,8,0.84) 0%, rgba(9,9,8,0.66) 50%, rgba(9,9,8,0.88) 100%)'
        : 'linear-gradient(180deg, rgba(250,249,245,0.88) 0%, rgba(250,249,245,0.76) 50%, rgba(250,249,245,0.9) 100%)';

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Restrained Atmospheric Background Photography */}
      <AnimatePresence mode="wait">
        {canShowImage && (
          <motion.img
            key={`${variant}-${imageSrc}`}
            src={imageSrc}
            alt=""
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            onError={() => setFailedSrcs((prev) => ({ ...prev, [imageSrc]: true }))}
            className={`absolute inset-0 w-full h-full object-cover object-center ${imgOpacityClass}`}
          />
        )}
      </AnimatePresence>

      {/* Directional contrast scrim */}
      <div className="absolute inset-0" style={{ background: scrimGradient }} />

      {/* Section-Specific Animated 2D Vector Art + Floating Ancient Cultural Scripts & Symbols */}
      <CulturalVectorStage themeId={themeId} section={section} />

      {variant === 'hero' && (
        <div
          className="absolute inset-x-0 bottom-0 h-32"
          style={{
            background:
              colorMode === 'dark'
                ? 'linear-gradient(to top, #090908 0%, transparent 100%)'
                : 'linear-gradient(to top, #FAF9F5 0%, transparent 100%)',
          }}
        />
      )}
    </div>
  );
}
