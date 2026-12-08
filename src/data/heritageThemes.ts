import artJapaneseSumie from '../assets/images/art_japanese_sumie_1796722806118.jpg';
import artJapaneseGallery from '../assets/images/art_japanese_gallery_1796723943839.jpg';
import artIndianHeritage from '../assets/images/art_indian_heritage_1796723943553.jpg';
import artIndianGallery from '../assets/images/art_indian_gallery_1796723946450.jpg';
import artEgyptianPapyrus from '../assets/images/art_egyptian_papyrus_1796722808333.jpg';
import artEgyptianGallery from '../assets/images/art_egyptian_gallery_1796723945912.jpg';
import artEuropeanRenaissance from '../assets/images/art_european_renaissance_1796722808419.jpg';
import artEuropeanGallery from '../assets/images/art_european_gallery_1796723946189.jpg';

export type HeritageThemeId = 'japanese' | 'indian' | 'egyptian' | 'european';
export type ColorMode = 'dark' | 'light';

export interface HeritageThemeConfig {
  id: HeritageThemeId;
  name: string;
  shortLabel: string;
  tradition: string;
  sealMark: string;
  scrollHeading: string;
  backdropImage: string;
  galleryImage: string;
  accent: string;
  accentDeep: string;
  accentBright: string;
  accentSoft: string;
  gold: string;
  threeColors: {
    accentMain: number;
    accentDeep: number;
    accentBright: number;
    accentSoft: number;
    metal: number;
    ringLight: number;
    ringDark: number;
  };
  /** Pentatonic / Raga / Phrygian / Baroque harmonic frequencies (Hz) */
  audioScale: number[];
  droneRoot: number;
}

export const HERITAGE_THEMES: Record<HeritageThemeId, HeritageThemeConfig> = {
  japanese: {
    id: 'japanese',
    name: 'Japanese Art',
    shortLabel: 'Japanese',
    tradition: 'Sumi-e Ink & Kintsugi',
    sealMark: '匠',
    scrollHeading: 'Scroll of Craft',
    backdropImage: artJapaneseSumie,
    galleryImage: artJapaneseGallery,
    accent: '#D9381E',
    accentDeep: '#8F1D0C',
    accentBright: '#F05A3C',
    accentSoft: '#F6A18E',
    gold: '#D4AF5A',
    threeColors: {
      accentMain: 0xd9381e,
      accentDeep: 0x8f1d0c,
      accentBright: 0xf05a3c,
      accentSoft: 0xf6a18e,
      metal: 0xd4af5a,
      ringLight: 0xe9e6de,
      ringDark: 0x1a1918,
    },
    audioScale: [220, 246.94, 293.66, 329.63, 392.0, 440.0, 523.25],
    droneRoot: 110,
  },
  indian: {
    id: 'indian',
    name: 'Ancient Indian Art',
    shortLabel: 'Indian',
    tradition: 'Temple Stone & Sacred Geometry',
    sealMark: 'श्री',
    scrollHeading: 'Tālapatra Folio',
    backdropImage: artIndianHeritage,
    galleryImage: artIndianGallery,
    accent: '#E04A1B',
    accentDeep: '#942608',
    accentBright: '#F4723E',
    accentSoft: '#F8B18E',
    gold: '#D9A441',
    threeColors: {
      accentMain: 0xe04a1b,
      accentDeep: 0x942608,
      accentBright: 0xf4723e,
      accentSoft: 0xf8b18e,
      metal: 0xd9a441,
      ringLight: 0xebe3d5,
      ringDark: 0x1d1915,
    },
    audioScale: [196.0, 220.0, 246.94, 293.66, 329.63, 369.99, 392.0],
    droneRoot: 98,
  },
  egyptian: {
    id: 'egyptian',
    name: 'Egyptian Art',
    shortLabel: 'Egyptian',
    tradition: 'Pharaonic Granite & Papyrus',
    sealMark: '☉',
    scrollHeading: 'Papyrus Chronicle',
    backdropImage: artEgyptianPapyrus,
    galleryImage: artEgyptianGallery,
    accent: '#C8431A',
    accentDeep: '#7E230B',
    accentBright: '#E56B3E',
    accentSoft: '#F0AA88',
    gold: '#DFB14B',
    threeColors: {
      accentMain: 0xc8431a,
      accentDeep: 0x7e230b,
      accentBright: 0xe56b3e,
      accentSoft: 0xf0aa88,
      metal: 0xdfb14b,
      ringLight: 0xe8dec8,
      ringDark: 0x1c1814,
    },
    audioScale: [185.0, 196.0, 233.08, 246.94, 277.18, 293.66, 369.99],
    droneRoot: 92.5,
  },
  european: {
    id: 'european',
    name: 'European Art',
    shortLabel: 'European',
    tradition: 'Renaissance Chiaroscuro & Folio',
    sealMark: '✦',
    scrollHeading: 'Atelier Codex',
    backdropImage: artEuropeanRenaissance,
    galleryImage: artEuropeanGallery,
    accent: '#C42B23',
    accentDeep: '#7A1410',
    accentBright: '#E24F45',
    accentSoft: '#F09B94',
    gold: '#C59B5F',
    threeColors: {
      accentMain: 0xc42b23,
      accentDeep: 0x7a1410,
      accentBright: 0xe24f45,
      accentSoft: 0xf09b94,
      metal: 0xc59b5f,
      ringLight: 0xe6e2da,
      ringDark: 0x1a1817,
    },
    audioScale: [220.0, 261.63, 293.66, 329.63, 349.23, 440.0, 523.25],
    droneRoot: 110,
  },
};

export const HERITAGE_THEME_LIST: HeritageThemeConfig[] = [
  HERITAGE_THEMES.japanese,
  HERITAGE_THEMES.indian,
  HERITAGE_THEMES.egyptian,
  HERITAGE_THEMES.european,
];
