import type { HeritageThemeId } from '../data/heritageThemes';

export type SectionStage = 'hero' | 'scroll' | 'projects' | 'research' | 'contact';

interface CulturalVectorStageProps {
  themeId: HeritageThemeId;
  section: SectionStage;
}

interface FloatingInscription {
  text: string;
  top: string;
  left: string;
  size: string;
  delay: string;
  vertical?: boolean;
}

const FLOATING_TEXTS: Record<HeritageThemeId, Record<SectionStage, FloatingInscription[]>> = {
  indian: {
    hero: [
      { text: 'ॐ', top: '12%', left: '54%', size: 'text-4xl md:text-5xl', delay: '0s' },
      { text: 'विद्या ददाति विनयम्', top: '20%', left: '74%', size: 'text-sm md:text-base', delay: '1.8s' },
      { text: 'सत्यमेव जयते', top: '76%', left: '6%', size: 'text-xs md:text-sm', delay: '3.1s' },
      { text: 'श्री', top: '70%', left: '84%', size: 'text-2xl md:text-3xl', delay: '2.4s' },
    ],
    scroll: [
      { text: 'ज्ञानं परमं बलम्', top: '10%', left: '6%', size: 'text-sm md:text-base', delay: '0.5s' },
      { text: 'योगः कर्मसु कौशलम्', top: '16%', left: '76%', size: 'text-sm md:text-base', delay: '2.2s' },
      { text: 'तत् त्वम् असि', top: '82%', left: '12%', size: 'text-xs md:text-sm', delay: '3.4s' },
      { text: 'ॐ', top: '78%', left: '88%', size: 'text-3xl', delay: '1.1s' },
    ],
    projects: [
      { text: 'विश्वकर्मा शिल्पम्', top: '12%', left: '42%', size: 'text-sm md:text-base', delay: '0.4s' },
      { text: 'असतो मा सद्गमय', top: '84%', left: '68%', size: 'text-xs md:text-sm', delay: '2.6s' },
      { text: 'यन्त्र · तन्त्र', top: '24%', left: '84%', size: 'text-sm', delay: '1.5s' },
    ],
    research: [
      { text: 'वेदाङ्ग ज्योतिषम्', top: '8%', left: '72%', size: 'text-sm md:text-base', delay: '0.8s' },
      { text: 'प्रज्ञानं ब्रह्म', top: '48%', left: '4%', size: 'text-sm', delay: '2.4s' },
      { text: 'न हि ज्ञानेन सदृशम्', top: '88%', left: '74%', size: 'text-xs md:text-sm', delay: '3.2s' },
    ],
    contact: [
      { text: 'वसुधैव कुटुम्बकम्', top: '14%', left: '68%', size: 'text-sm md:text-base', delay: '0.6s' },
      { text: 'शुभं भवतु', top: '78%', left: '8%', size: 'text-sm', delay: '2.1s' },
      { text: 'ॐ शान्तिः', top: '82%', left: '84%', size: 'text-base', delay: '3.0s' },
    ],
  },
  japanese: {
    hero: [
      { text: '匠', top: '14%', left: '52%', size: 'text-4xl md:text-5xl', delay: '0s' },
      { text: '知行合一', top: '16%', left: '88%', size: 'text-sm md:text-base', delay: '1.6s', vertical: true },
      { text: '一期一会', top: '74%', left: '6%', size: 'text-xs md:text-sm', delay: '2.9s' },
      { text: '道', top: '72%', left: '80%', size: 'text-3xl', delay: '2.1s' },
    ],
    scroll: [
      { text: '侘寂', top: '12%', left: '8%', size: 'text-xl md:text-2xl', delay: '0.5s' },
      { text: '温故知新', top: '14%', left: '88%', size: 'text-sm', delay: '2.0s', vertical: true },
      { text: '無心', top: '80%', left: '12%', size: 'text-lg', delay: '3.2s' },
      { text: '静寂', top: '76%', left: '82%', size: 'text-lg', delay: '1.4s' },
    ],
    projects: [
      { text: '創造の道', top: '11%', left: '44%', size: 'text-sm md:text-base', delay: '0.7s' },
      { text: '風林火山', top: '22%', left: '90%', size: 'text-sm', delay: '2.4s', vertical: true },
      { text: '技と心', top: '84%', left: '10%', size: 'text-sm', delay: '1.9s' },
    ],
    research: [
      { text: '探究の理', top: '9%', left: '76%', size: 'text-sm md:text-base', delay: '0.4s' },
      { text: '森羅万象', top: '46%', left: '4%', size: 'text-sm', delay: '2.5s', vertical: true },
      { text: '智', top: '86%', left: '86%', size: 'text-3xl', delay: '1.6s' },
    ],
    contact: [
      { text: '縁を紡ぐ', top: '14%', left: '76%', size: 'text-sm md:text-base', delay: '0.9s' },
      { text: '和敬清寂', top: '78%', left: '8%', size: 'text-sm', delay: '2.2s' },
    ],
  },
  egyptian: {
    hero: [
      { text: '𓂀', top: '13%', left: '53%', size: 'text-4xl md:text-5xl', delay: '0s' },
      { text: '𓋹 𓆣 𓇳', top: '20%', left: '78%', size: 'text-lg md:text-xl', delay: '1.7s' },
      { text: '𓊹 𓅓 𓆓', top: '76%', left: '7%', size: 'text-base md:text-lg', delay: '2.8s' },
      { text: '☉', top: '70%', left: '85%', size: 'text-3xl', delay: '2.1s' },
    ],
    scroll: [
      { text: '𓏟 𓋹 𓇯', top: '11%', left: '8%', size: 'text-lg md:text-xl', delay: '0.6s' },
      { text: '𓂀 𓆣 𓊹', top: '14%', left: '80%', size: 'text-lg md:text-xl', delay: '2.1s' },
      { text: '𓈗 𓈗 𓈗', top: '84%', left: '14%', size: 'text-base', delay: '3.0s' },
      { text: '𓋹', top: '78%', left: '88%', size: 'text-3xl', delay: '1.2s' },
    ],
    projects: [
      { text: '𓉐 𓂋 𓏤', top: '11%', left: '44%', size: 'text-lg', delay: '0.5s' },
      { text: '𓆣 𓇳 𓂀', top: '84%', left: '74%', size: 'text-lg', delay: '2.3s' },
      { text: '𓅓', top: '22%', left: '88%', size: 'text-3xl', delay: '1.5s' },
    ],
    research: [
      { text: '𓇼 𓇯 𓂀', top: '8%', left: '76%', size: 'text-lg md:text-xl', delay: '0.7s' },
      { text: '𓏟 𓊹', top: '48%', left: '4%', size: 'text-xl', delay: '2.6s' },
      { text: '𓋹 𓇳', top: '88%', left: '80%', size: 'text-lg', delay: '1.8s' },
    ],
    contact: [
      { text: '𓋹 𓍑 𓋴', top: '14%', left: '74%', size: 'text-lg md:text-xl', delay: '0.8s' },
      { text: '𓇳 𓂀', top: '80%', left: '10%', size: 'text-lg', delay: '2.0s' },
    ],
  },
  european: {
    hero: [
      { text: '✦', top: '13%', left: '53%', size: 'text-4xl', delay: '0s' },
      { text: 'SCIENTIA POTENTIA EST', top: '19%', left: '70%', size: 'text-xs md:text-sm tracking-[0.22em]', delay: '1.6s' },
      { text: 'RATIO ET ORDO', top: '77%', left: '6%', size: 'text-xs tracking-[0.24em]', delay: '2.8s' },
      { text: 'MMXXVI', top: '72%', left: '82%', size: 'text-sm tracking-[0.3em]', delay: '2.0s' },
    ],
    scroll: [
      { text: 'ARS LONGA · VITA BREVIS', top: '11%', left: '6%', size: 'text-xs tracking-[0.22em]', delay: '0.5s' },
      { text: 'AUREA PROPORTIO', top: '15%', left: '76%', size: 'text-xs tracking-[0.22em]', delay: '2.1s' },
      { text: 'CODEX · I', top: '83%', left: '10%', size: 'text-xs tracking-[0.26em]', delay: '3.1s' },
      { text: '☉', top: '78%', left: '88%', size: 'text-2xl', delay: '1.3s' },
    ],
    projects: [
      { text: 'MACHINA ET INGENIUM', top: '11%', left: '40%', size: 'text-xs tracking-[0.22em]', delay: '0.6s' },
      { text: 'PER ASPERA AD ASTRA', top: '85%', left: '68%', size: 'text-xs tracking-[0.22em]', delay: '2.4s' },
    ],
    research: [
      { text: 'DE REVOLUTIONIBUS', top: '8%', left: '72%', size: 'text-xs tracking-[0.24em]', delay: '0.7s' },
      { text: 'VERITAS', top: '48%', left: '4%', size: 'text-xs tracking-[0.3em]', delay: '2.3s' },
      { text: 'FOLIO · XXVI', top: '88%', left: '78%', size: 'text-xs tracking-[0.26em]', delay: '1.9s' },
    ],
    contact: [
      { text: 'AD ASTRA', top: '14%', left: '76%', size: 'text-xs tracking-[0.26em]', delay: '0.8s' },
      { text: 'FINIS CORONAT OPUS', top: '80%', left: '8%', size: 'text-xs tracking-[0.22em]', delay: '2.2s' },
    ],
  },
};

/** Distinct animated 2D vector art per (themeId × section) — zero static images */
function SectionVectorArt({ themeId, section }: CulturalVectorStageProps) {
  // ======================= ANCIENT INDIAN ART =======================
  if (themeId === 'indian') {
    switch (section) {
      case 'hero': {
        const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
        return (
          <svg viewBox="0 0 800 800" className="absolute -right-24 top-1/2 -translate-y-1/2 w-[660px] h-[660px] opacity-40 svg-slow-orbit" aria-hidden="true">
            <circle cx="400" cy="400" r="335" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" strokeDasharray="10 6" />
            <circle cx="400" cy="400" r="245" fill="none" stroke="var(--color-accent)" strokeWidth="1.1" />
            {petals.map((deg) => (
              <path
                key={deg}
                d="M400 105 Q424 182 400 245 Q376 182 400 105 Z"
                fill="none"
                stroke="var(--color-gold)"
                strokeWidth="1"
                transform={`rotate(${deg} 400 400)`}
              />
            ))}
            <polygon points="400,210 564,495 236,495" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" />
            <polygon points="400,590 564,305 236,305" fill="none" stroke="var(--color-accent)" strokeWidth="1.2" />
          </svg>
        );
      }
      case 'scroll':
        // Carved Temple Torana Arch & Kalasha Finial Geometry
        return (
          <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
            <path d="M80 540 L80 170 Q340 40 600 95 Q860 40 1120 170 L1120 540" fill="none" stroke="var(--color-gold)" strokeWidth="1.4" className="svg-flow-line" />
            <path d="M120 540 L120 190 Q350 80 600 130 Q850 80 1080 190 L1080 540" fill="none" stroke="var(--color-accent)" strokeWidth="1" strokeOpacity="0.7" />
            <circle cx="600" cy="70" r="28" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" />
            <circle cx="600" cy="70" r="14" fill="none" stroke="var(--color-accent)" strokeWidth="1.2" />
          </svg>
        );
      case 'projects':
        // Ancient Indian Stepwell (Baoli / Chand Baori) Isometric Geometric Lattice
        return (
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-34" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((row) => (
              <g key={row} transform={`translate(0, ${row * 96})`}>
                {[0, 1, 2, 3, 4, 5, 6].map((col) => (
                  <polygon
                    key={col}
                    points={`${col * 200},48 ${col * 200 + 100},0 ${col * 200 + 200},48 ${col * 200 + 100},96`}
                    fill="none"
                    stroke={row % 2 === 0 ? 'var(--color-gold)' : 'var(--color-accent)'}
                    strokeWidth="0.9"
                    strokeOpacity="0.45"
                  />
                ))}
              </g>
            ))}
          </svg>
        );
      case 'research':
        // Ancient Jantar Mantar Astronomical Yantra & Planetary Meridian Rings
        return (
          <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
            <g className="svg-slow-orbit" style={{ transformOrigin: '920px 340px' }}>
              <circle cx="920" cy="340" r="260" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" strokeDasharray="8 6" />
              <ellipse cx="920" cy="340" rx="260" ry="110" fill="none" stroke="var(--color-accent)" strokeWidth="1.1" />
              <ellipse cx="920" cy="340" rx="110" ry="260" fill="none" stroke="var(--color-gold)" strokeWidth="1" />
            </g>
            <line x1="620" y1="340" x2="1200" y2="340" stroke="var(--color-gold)" strokeWidth="0.9" className="svg-flow-line" />
            <line x1="920" y1="40" x2="920" y2="640" stroke="var(--color-accent)" strokeWidth="0.9" strokeOpacity="0.6" />
          </svg>
        );
      case 'contact':
        // Sacred Diya Radiance & Concentric Ripples
        return (
          <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-34" aria-hidden="true">
            {[90, 165, 245, 330, 420].map((r, i) => (
              <circle
                key={r}
                cx="260"
                cy="420"
                r={r}
                fill="none"
                stroke={i % 2 === 0 ? 'var(--color-gold)' : 'var(--color-accent)'}
                strokeWidth="1"
                strokeDasharray={i % 2 === 0 ? '6 8' : undefined}
              />
            ))}
            <path d="M260 330 Q282 374 260 402 Q238 374 260 330 Z" fill="var(--color-accent)" fillOpacity="0.28" stroke="var(--color-gold)" strokeWidth="1.3" />
          </svg>
        );
    }
  }

  // ======================= JAPANESE ART =======================
  if (themeId === 'japanese') {
    switch (section) {
      case 'hero':
        // Seigaiha Ocean Waves & Vermilion Sun Orbit
        return (
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-38" aria-hidden="true">
            <circle cx="940" cy="150" r="82" fill="var(--color-accent)" fillOpacity="0.14" />
            <circle cx="940" cy="150" r="112" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" strokeDasharray="6 8" className="svg-slow-orbit" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <g key={i} transform={`translate(${i * 185 - 20}, 500)`}>
                <circle cx="92" cy="70" r="88" fill="none" stroke="var(--color-gold)" strokeWidth="1.1" />
                <circle cx="92" cy="70" r="62" fill="none" stroke="var(--color-gold)" strokeWidth="0.85" />
                <circle cx="92" cy="70" r="38" fill="none" stroke="var(--color-accent)" strokeWidth="1" />
              </g>
            ))}
          </svg>
        );
      case 'scroll':
        // Swaying Bamboo Stalks & Floating Sakura Petals
        return (
          <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
            <path d="M90 560 Q105 320 84 0" fill="none" stroke="var(--color-gold)" strokeWidth="2" />
            <path d="M135 560 Q148 340 162 20" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" strokeOpacity="0.7" />
            <path d="M1110 560 Q1090 300 1120 0" fill="none" stroke="var(--color-gold)" strokeWidth="2" />
            <path d="M88 180 Q145 162 178 140 M96 320 Q152 308 184 290 M1102 220 Q1042 200 1015 178" fill="none" stroke="var(--color-accent)" strokeWidth="1.2" className="svg-flow-line" />
          </svg>
        );
      case 'projects':
        // Traditional Asanoha / Kumiko Geometric Star Lattice
        return (
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-32" aria-hidden="true">
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4, 5].map((col) => {
                const x = col * 220 + (row % 2) * 110;
                const y = row * 170 + 80;
                return (
                  <g key={`${row}-${col}`} transform={`translate(${x}, ${y})`}>
                    <polygon points="0,-70 60,-35 60,35 0,70 -60,35 -60,-35" fill="none" stroke="var(--color-gold)" strokeWidth="0.85" strokeOpacity="0.55" />
                    <line x1="0" y1="-70" x2="0" y2="70" stroke="var(--color-accent)" strokeWidth="0.7" strokeOpacity="0.45" />
                    <line x1="-60" y1="-35" x2="60" y2="35" stroke="var(--color-gold)" strokeWidth="0.7" strokeOpacity="0.4" />
                    <line x1="60" y1="-35" x2="-60" y2="35" stroke="var(--color-gold)" strokeWidth="0.7" strokeOpacity="0.4" />
                  </g>
                );
              })
            )}
          </svg>
        );
      case 'research':
        // Minimalist Torii Shrine Architecture & Kintsugi Gold Fracture Veins
        return (
          <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
            <path d="M760 150 Q940 190 1120 150" fill="none" stroke="var(--color-accent)" strokeWidth="3.5" />
            <line x1="800" y1="215" x2="1080" y2="215" stroke="var(--color-gold)" strokeWidth="2" />
            <line x1="845" y1="168" x2="835" y2="540" stroke="var(--color-gold)" strokeWidth="2.2" />
            <line x1="1035" y1="168" x2="1045" y2="540" stroke="var(--color-gold)" strokeWidth="2.2" />
            <path d="M0 510 L210 470 L390 520 L620 445 L880 488 L1200 430" fill="none" stroke="var(--color-gold)" strokeWidth="1.4" className="svg-flow-line" />
          </svg>
        );
      case 'contact':
        // Breathing Zen Enso Brush Circle
        return (
          <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
            <circle cx="920" cy="250" r="165" fill="none" stroke="var(--color-gold)" strokeWidth="3" strokeDasharray="860 180" strokeLinecap="round" className="svg-slow-orbit" />
            <circle cx="920" cy="250" r="130" fill="none" stroke="var(--color-accent)" strokeWidth="1.1" strokeDasharray="8 10" />
          </svg>
        );
    }
  }

  // ======================= EGYPTIAN ART =======================
  if (themeId === 'egyptian') {
    switch (section) {
      case 'hero':
        // Winged Solar Disc & Pyramid Triangulation
        return (
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-38" aria-hidden="true">
            <circle cx="600" cy="115" r="44" fill="var(--color-gold)" fillOpacity="0.15" stroke="var(--color-gold)" strokeWidth="1.4" />
            <path d="M120 115 L538 115 M662 115 L1080 115" stroke="var(--color-gold)" strokeWidth="1.3" className="svg-flow-line" />
            <path d="M220 136 L544 124 M656 124 L980 136" stroke="var(--color-accent)" strokeWidth="1.1" />
            <polygon points="600,180 890,565 310,565" fill="none" stroke="var(--color-gold)" strokeWidth="1.1" />
            <polygon points="600,255 815,565 385,565" fill="none" stroke="var(--color-accent)" strokeWidth="1" />
          </svg>
        );
      case 'scroll':
        // Papyrus Lotus Columns & Nile Water Chevron Frieze
        return (
          <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
            <path d="M70 540 L70 110 Q40 80 70 60 Q100 80 70 110 M1130 540 L1130 110 Q1100 80 1130 60 Q1160 80 1130 110" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" />
            <polyline points="0,505 40,485 80,505 120,485 160,505 200,485 240,505 280,485 320,505 360,485 400,505 440,485 480,505 520,485 560,505 600,485 640,505 680,485 720,505 760,485 800,505 840,485 880,505 920,485 960,505 1000,485 1040,505 1080,485 1120,505 1160,485 1200,505" fill="none" stroke="var(--color-accent)" strokeWidth="1.2" className="svg-flow-line" />
          </svg>
        );
      case 'projects':
        // Sacred Scarab Geometric Wing Grid
        return (
          <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-34" aria-hidden="true">
            <ellipse cx="600" cy="300" rx="68" ry="102" fill="none" stroke="var(--color-gold)" strokeWidth="1.3" />
            <path d="M532 275 Q320 140 120 220 Q280 340 532 330 M668 275 Q880 140 1080 220 Q920 340 668 330" fill="none" stroke="var(--color-gold)" strokeWidth="1.15" className="svg-flow-line" />
            <circle cx="600" cy="145" r="32" fill="none" stroke="var(--color-accent)" strokeWidth="1.3" />
          </svg>
        );
      case 'research':
        // Eye of Horus Geometric Ratio Grid & Star Meridian
        return (
          <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
            <path d="M680 320 Q880 190 1080 320 Q880 410 680 320 Z" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" />
            <circle cx="880" cy="312" r="44" fill="none" stroke="var(--color-accent)" strokeWidth="1.4" />
            <path d="M880 375 L880 485 M840 375 Q790 460 735 455" fill="none" stroke="var(--color-gold)" strokeWidth="1.4" />
            <circle cx="880" cy="312" r="160" fill="none" stroke="var(--color-gold)" strokeWidth="0.9" strokeDasharray="6 8" className="svg-slow-orbit" />
          </svg>
        );
      case 'contact':
        // Radiating Aten Sun & Obelisk Silhouette
        return (
          <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
            <circle cx="960" cy="110" r="38" fill="var(--color-gold)" fillOpacity="0.18" stroke="var(--color-gold)" strokeWidth="1.4" />
            {[-40, -20, 0, 20, 40].map((offset) => (
              <line key={offset} x1="960" y1="148" x2={960 + offset * 7} y2="490" stroke="var(--color-gold)" strokeWidth="0.9" className="svg-flow-line" />
            ))}
            <polygon points="180,90 202,132 214,490 146,490 158,132" fill="none" stroke="var(--color-accent)" strokeWidth="1.3" />
          </svg>
        );
    }
  }

  // ======================= EUROPEAN RENAISSANCE ART =======================
  switch (section) {
    case 'hero':
      // Vitruvian Circle, Square & Compass
      return (
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-38" aria-hidden="true">
          <circle cx="880" cy="300" r="230" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" strokeDasharray="6 6" className="svg-slow-orbit" />
          <rect x="698" y="118" width="364" height="364" fill="none" stroke="var(--color-gold)" strokeWidth="1" />
          <line x1="698" y1="118" x2="1062" y2="482" stroke="var(--color-accent)" strokeWidth="0.95" />
          <line x1="1062" y1="118" x2="698" y2="482" stroke="var(--color-accent)" strokeWidth="0.95" />
          <circle cx="880" cy="300" r="132" fill="none" stroke="var(--color-accent)" strokeWidth="1.15" />
        </svg>
      );
    case 'scroll':
      // Renaissance Archway Blueprint & Golden Ratio Spiral Arcs
      return (
        <svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
          <path d="M90 540 L90 250 A220 220 0 0 1 530 250 L530 540" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" />
          <path d="M670 540 L670 250 A220 220 0 0 1 1110 250 L1110 540" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" />
          <path d="M600 40 L600 540 M40 250 L1160 250" stroke="var(--color-accent)" strokeWidth="0.9" className="svg-flow-line" />
        </svg>
      );
    case 'projects':
      // Da Vinci Mechanical Precision Gears & Engineering Compass Lines
      return (
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-34" aria-hidden="true">
          <g className="svg-slow-orbit" style={{ transformOrigin: '220px 300px' }}>
            <circle cx="220" cy="300" r="150" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" strokeDasharray="12 10" />
            <circle cx="220" cy="300" r="95" fill="none" stroke="var(--color-accent)" strokeWidth="1" />
          </g>
          <g className="svg-slow-orbit" style={{ transformOrigin: '980px 300px', animationDirection: 'reverse' }}>
            <circle cx="980" cy="300" r="185" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" strokeDasharray="10 8" />
            <circle cx="980" cy="300" r="120" fill="none" stroke="var(--color-accent)" strokeWidth="1" />
          </g>
          <line x1="220" y1="300" x2="980" y2="300" stroke="var(--color-gold)" strokeWidth="0.9" className="svg-flow-line" />
        </svg>
      );
    case 'research':
      // Copernican Celestial Armillary & Star Chart Orbits
      return (
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-36" aria-hidden="true">
          <g className="svg-slow-orbit" style={{ transformOrigin: '900px 350px' }}>
            <circle cx="900" cy="350" r="240" fill="none" stroke="var(--color-gold)" strokeWidth="1.2" />
            <ellipse cx="900" cy="350" rx="240" ry="86" fill="none" stroke="var(--color-accent)" strokeWidth="1.1" transform="rotate(28 900 350)" />
            <ellipse cx="900" cy="350" rx="240" ry="86" fill="none" stroke="var(--color-gold)" strokeWidth="1" transform="rotate(-28 900 350)" />
          </g>
          <circle cx="900" cy="350" r="20" fill="var(--color-accent)" fillOpacity="0.22" stroke="var(--color-gold)" strokeWidth="1.2" />
        </svg>
      );
    case 'contact': {
      // Gothic Cathedral Rose Window Tracery
      const spokes = Array.from({ length: 12 }, (_, i) => i * 30);
      return (
        <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full opacity-34" aria-hidden="true">
          <g className="svg-slow-orbit" style={{ transformOrigin: '940px 250px' }}>
            <circle cx="940" cy="250" r="190" fill="none" stroke="var(--color-gold)" strokeWidth="1.3" />
            <circle cx="940" cy="250" r="120" fill="none" stroke="var(--color-accent)" strokeWidth="1" />
            {spokes.map((deg) => (
              <line
                key={deg}
                x1="940"
                y1="60"
                x2="940"
                y2="440"
                stroke="var(--color-gold)"
                strokeWidth="0.9"
                transform={`rotate(${deg} 940 250)`}
              />
            ))}
          </g>
        </svg>
      );
    }
  }
}

export function CulturalVectorStage({ themeId, section }: CulturalVectorStageProps) {
  const inscriptions = FLOATING_TEXTS[themeId][section];

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Unique Section Animated 2D Vector Artwork */}
      <SectionVectorArt themeId={themeId} section={section} />

      {/* Gently Floating Ancient Cultural Scripts & Sacred Symbols */}
      {inscriptions.map((item, idx) => (
        <span
          key={`${themeId}-${section}-${idx}`}
          className={`absolute font-display font-medium ${item.size} ${
            idx % 2 === 0 ? 'float-ancient-slow text-[var(--color-gold)]/45' : 'float-ancient-drift text-[var(--color-accent)]/42'
          } ${item.vertical ? '[writing-mode:vertical-rl]' : ''}`}
          style={{
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
          }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}
