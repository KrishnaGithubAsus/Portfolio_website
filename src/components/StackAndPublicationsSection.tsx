import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Bot,
  Check,
  Code2,
  Copy,
  Cpu,
  Database,
  GraduationCap,
  Search,
  Server,
  Trophy,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  EDUCATION,
  PUBLICATIONS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import {
  HERITAGE_THEMES,
  type ColorMode,
  type HeritageThemeId,
} from '../data/heritageThemes';
import { soundEngine } from '../utils/soundEngine';
import { HeritageBackdrop } from './HeritageBackdrop';

interface StackAndPublicationsSectionProps {
  themeId: HeritageThemeId;
  colorMode: ColorMode;
}

const DOMAIN_ICONS = [Bot, Search, Cpu, Code2, Server, Database];

const CITATIONS: Record<string, string> = {
  'iipem-2026': `@inproceedings{kumar2026graphenhanced,\n  title={Graph-Enhanced Agentic Retrieval-Augmented Generation for Reproducible Industrial Fault Diagnosis},\n  author={Kumar, Krishna},\n  booktitle={IIPEM 2026},\n  year={2026}\n}`,
  'ieee-iciptm-2026': `@inproceedings{chauhan2026skincancer,\n  title={Skin Cancer Classification Using Machine Learning},\n  author={Chauhan, H. and Jain, D. and Kumar, K. and Sharma, K.},\n  booktitle={IEEE ICIPTM 2026},\n  year={2026},\n  doi={10.1109/ICIPTM69057.2026.11465557}\n}`,
};

/** Interactive 2D Animated SVG Constellation for the Active Skill Domain */
function SkillConstellationVisual({
  domain,
  items,
  sealMark,
}: {
  domain: string;
  items: string[];
  sealMark: string;
}) {
  const cx = 240;
  const cy = 175;
  const count = items.length;

  return (
    <svg viewBox="0 0 480 350" className="w-full h-[290px] sm:h-[330px]" aria-label={`${domain} technology constellation`}>
      {/* Concentric orbital rings */}
      <circle
        cx={cx}
        cy={cy}
        r="142"
        fill="none"
        stroke="var(--border-hairline)"
        strokeWidth="1"
        strokeDasharray="4 6"
        className="svg-slow-orbit"
      />
      <circle
        cx={cx}
        cy={cy}
        r="96"
        fill="none"
        stroke="var(--color-gold)"
        strokeOpacity="0.35"
        strokeWidth="1"
      />

      {/* Animated spokes & satellite technology nodes */}
      {items.map((skill, idx) => {
        const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
        const radius = count > 8 ? (idx % 2 === 0 ? 142 : 102) : 124;
        const nx = cx + Math.cos(angle) * radius;
        const ny = cy + Math.sin(angle) * radius;
        const anchor = Math.cos(angle) > 0.25 ? 'start' : Math.cos(angle) < -0.25 ? 'end' : 'middle';
        const labelOffsetX = Math.cos(angle) > 0.25 ? 11 : Math.cos(angle) < -0.25 ? -11 : 0;
        const labelOffsetY = Math.abs(Math.cos(angle)) <= 0.25 ? (Math.sin(angle) > 0 ? 18 : -12) : 3.5;

        return (
          <g key={skill}>
            <line
              x1={cx}
              y1={cy}
              x2={nx}
              y2={ny}
              stroke={idx % 2 === 0 ? 'var(--color-accent)' : 'var(--color-gold)'}
              strokeOpacity="0.55"
              strokeWidth="1.2"
              className="svg-flow-line"
            />
            <circle
              cx={nx}
              cy={ny}
              r="5.5"
              fill="var(--bg-elevated)"
              stroke={idx % 2 === 0 ? 'var(--color-accent)' : 'var(--color-gold)'}
              strokeWidth="2"
            />
            <text
              x={nx + labelOffsetX}
              y={ny + labelOffsetY}
              textAnchor={anchor}
              fontSize="10.5"
              fontFamily="var(--font-mono)"
              fill="var(--text-ink)"
            >
              {skill}
            </text>
          </g>
        );
      })}

      {/* Central Domain Core */}
      <circle
        cx={cx}
        cy={cy}
        r="42"
        fill="var(--bg-elevated)"
        stroke="var(--color-accent)"
        strokeWidth="1.8"
      />
      <circle
        cx={cx}
        cy={cy}
        r="34"
        fill="var(--color-accent-4)"
        stroke="var(--color-gold)"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <text
        x={cx}
        y={cy - 2}
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
        fontFamily="var(--font-display)"
        fill="var(--color-accent)"
      >
        {sealMark}
      </text>
      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fontSize="8.5"
        fontFamily="var(--font-mono)"
        fill="var(--text-ink)"
      >
        {count} Tools
      </text>
    </svg>
  );
}

/** Custom Animated 2D Visual Schematic for each 2026 Research Paper */
function PublicationVisual({ pubId }: { pubId: string }) {
  if (pubId === 'iipem-2026') {
    return (
      <svg viewBox="0 0 360 104" className="w-full h-24" aria-hidden="true">
        {/* Knowledge Graph Nodes */}
        <circle cx="38" cy="30" r="10" fill="var(--bg-elevated)" stroke="var(--color-gold)" strokeWidth="1.3" />
        <circle cx="88" cy="24" r="8" fill="var(--bg-elevated)" stroke="var(--color-accent)" strokeWidth="1.3" />
        <circle cx="62" cy="74" r="9" fill="var(--bg-elevated)" stroke="var(--color-gold)" strokeWidth="1.3" />
        <line x1="47" y1="28" x2="80" y2="25" stroke="var(--color-gold)" strokeWidth="1.2" />
        <line x1="43" y1="39" x2="57" y2="66" stroke="var(--color-accent)" strokeWidth="1.2" />
        <line x1="84" y1="31" x2="67" y2="66" stroke="var(--color-gold)" strokeWidth="1.2" />
        <text x="62" y="96" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">
          Knowledge Graph
        </text>

        {/* Flow Arrow */}
        <line x1="98" y1="50" x2="146" y2="50" stroke="var(--color-accent)" strokeWidth="1.5" className="svg-flow-line" />

        {/* Agentic RAG */}
        <rect x="148" y="24" width="90" height="52" rx="10" fill="var(--bg-elevated)" stroke="var(--color-accent)" strokeWidth="1.4" />
        <text x="193" y="47" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-ink)" fontFamily="var(--font-mono)">
          Agentic RAG
        </text>
        <text x="193" y="61" textAnchor="middle" fontSize="8" fill="var(--color-gold)" fontFamily="var(--font-mono)">
          Deterministic
        </text>

        <line x1="238" y1="50" x2="274" y2="50" stroke="var(--color-gold)" strokeWidth="1.5" className="svg-flow-line" />

        {/* Industrial Fault Diagnosis */}
        <rect x="276" y="24" width="72" height="52" rx="10" fill="var(--bg-elevated)" stroke="var(--color-gold)" strokeWidth="1.3" />
        <text x="312" y="47" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-ink)" fontFamily="var(--font-mono)">
          Fault
        </text>
        <text x="312" y="61" textAnchor="middle" fontSize="8" fill="var(--color-accent)" fontFamily="var(--font-mono)">
          Trace
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 104" className="w-full h-24" aria-hidden="true">
      {/* Stacked Conv Layers */}
      <rect x="20" y="24" width="26" height="54" rx="5" fill="var(--bg-elevated)" stroke="var(--color-gold)" strokeWidth="1.2" />
      <rect x="54" y="30" width="22" height="42" rx="5" fill="var(--bg-elevated)" stroke="var(--color-accent)" strokeWidth="1.2" />
      <rect x="84" y="36" width="18" height="30" rx="5" fill="var(--bg-elevated)" stroke="var(--color-gold)" strokeWidth="1.2" />
      <text x="61" y="96" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">
        TF.js Browser CNN
      </text>

      <line x1="104" y1="51" x2="150" y2="51" stroke="var(--color-accent)" strokeWidth="1.5" className="svg-flow-line" />

      {/* 7 Lesion Classes */}
      <rect x="152" y="25" width="90" height="52" rx="10" fill="var(--bg-elevated)" stroke="var(--border-hairline)" strokeWidth="1.3" />
      <text x="197" y="47" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-ink)" fontFamily="var(--font-mono)">
        7 Lesions
      </text>
      <text x="197" y="62" textAnchor="middle" fontSize="8" fill="var(--text-muted)" fontFamily="var(--font-mono)">
        Zero-Server
      </text>

      <line x1="242" y1="51" x2="274" y2="51" stroke="var(--color-gold)" strokeWidth="1.5" className="svg-flow-line" />

      {/* ~87% Accuracy Arc Gauge */}
      <circle cx="312" cy="51" r="28" fill="var(--bg-elevated)" stroke="var(--border-hairline)" strokeWidth="4" />
      <circle
        cx="312"
        cy="51"
        r="28"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="4"
        strokeDasharray="152 176"
        strokeLinecap="round"
        transform="rotate(-90 312 51)"
      />
      <text x="312" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--text-ink)" fontFamily="var(--font-mono)">
        ~87%
      </text>
      <text x="312" y="96" textAnchor="middle" fontSize="8.5" fill="var(--color-gold)" fontFamily="var(--font-mono)">
        Accuracy
      </text>
    </svg>
  );
}

export function StackAndPublicationsSection({
  themeId,
  colorMode,
}: StackAndPublicationsSectionProps) {
  const [activeDomainIdx, setActiveDomainIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const theme = HERITAGE_THEMES[themeId];
  const activeGroup = SKILL_GROUPS[activeDomainIdx];

  const handleCopyBibtex = async (pubId: string) => {
    soundEngine.playTap();
    const bib = CITATIONS[pubId];
    if (!bib) return;
    try {
      await navigator.clipboard.writeText(bib);
      setCopiedId(pubId);
      window.setTimeout(() => setCopiedId((cur) => (cur === pubId ? null : cur)), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <section
      id="research"
      className="relative z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] overflow-hidden shadow-[0_-24px_60px_rgba(0,0,0,0.45)]"
    >
      {/* Theme-reactive full-bleed Museum Gallery Background Artwork + Unique 2D Cultural Vector Stage */}
      <HeritageBackdrop themeId={themeId} colorMode={colorMode} variant="gallery" section="research" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 py-22 md:py-30 space-y-20">
        {/* ===================================================================
            PART A: INTERACTIVE STACK CONSTELLATION EXPLORER
           =================================================================== */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--border-hairline)]">
            <div>
              <p className="text-xs font-mono text-[var(--color-accent)] tabular-nums">
                03. Technical Craft · {theme.name}
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-[var(--text-ink)]">
                Interactive Stack
              </h2>
            </div>
            <p className="text-xs font-mono text-[var(--text-muted)]">
              Select a domain to inspect its tool orbit
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Frosted Glass 2D Constellation Visualizer */}
            <div className="lg:col-span-7 rounded-2xl glass-panel p-5 md:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-xs text-[var(--color-accent)] tabular-nums">
                    0{activeDomainIdx + 1} / 0{SKILL_GROUPS.length}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl md:text-2xl font-semibold text-[var(--text-ink)]">
                    {activeGroup.domain}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[var(--color-gold)] tabular-nums">
                  {activeGroup.items.length} Core Skills
                </span>
              </div>

              <motion.div
                key={`${activeGroup.domain}-${themeId}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="my-2 flex items-center justify-center"
              >
                <SkillConstellationVisual
                  domain={activeGroup.domain}
                  items={activeGroup.items}
                  sealMark={theme.sealMark}
                />
              </motion.div>

              <p className="pt-3 border-t border-[var(--border-hairline)] text-xs font-mono text-[var(--text-secondary)] truncate">
                {activeGroup.items.join(' · ')}
              </p>
            </div>

            {/* Right: 6 Frosted Glass Domain Selectors */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {SKILL_GROUPS.map((group, idx) => {
                const Icon = DOMAIN_ICONS[idx] || Code2;
                const isActive = idx === activeDomainIdx;
                return (
                  <button
                    key={group.domain}
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setActiveDomainIdx(idx);
                    }}
                    onMouseEnter={() => setActiveDomainIdx(idx)}
                    aria-pressed={isActive}
                    className={`w-full text-left px-4 py-3.5 rounded-xl transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'glass-panel border-[var(--color-accent)]'
                        : 'glass-card hover:border-[var(--color-gold)]/70'
                    }`}
                    style={isActive ? { borderColor: 'var(--color-accent)' } : undefined}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                          isActive
                            ? 'bg-[var(--color-accent)] text-white'
                            : 'bg-[var(--bg-canvas)] text-[var(--color-gold)] border border-[var(--border-hairline)]'
                        }`}
                      >
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-[var(--text-ink)] truncate">
                          {group.domain}
                        </p>
                        <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">
                          {group.items.slice(0, 3).join(' · ')}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isActive ? 'text-[var(--color-accent)] font-medium' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {group.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ===================================================================
            PART B: RESEARCH MONOGRAPH EXHIBITION & HONORS
           =================================================================== */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--border-hairline)]">
            <div>
              <p className="text-xs font-mono text-[var(--color-accent)] tabular-nums">
                Peer-Reviewed · 2026
              </p>
              <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-[var(--text-ink)]">
                Publications &amp; Honors
              </h2>
            </div>
            <span className="text-xs font-mono text-[var(--color-gold)] tabular-nums">
              2 Papers · IEEE &amp; IIPEM
            </span>
          </div>

          {/* 2 Frosted Glass Research Monograph Cards */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {PUBLICATIONS.map((pub, idx) => (
              <article
                key={pub.id}
                data-scroll-plaque
                className="rounded-2xl glass-panel hover:border-[var(--color-accent)] transition-colors overflow-hidden flex flex-col justify-between"
              >
                {/* Top Animated Architecture Visual Plate */}
                <div className="p-5 pb-3 bg-black/[0.14] dark:bg-black/[0.28] border-b border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[var(--color-accent)]">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{pub.venue}</span>
                    </span>
                    <span className="text-[var(--text-muted)] tabular-nums">Paper 0{idx + 1}</span>
                  </div>
                  <PublicationVisual pubId={pub.id} />
                </div>

                {/* Monograph Title & Working Actions */}
                <div className="p-6 flex flex-col justify-between gap-5 flex-1">
                  <div>
                    <h3 className="font-display text-lg md:text-xl font-semibold text-[var(--text-ink)] leading-snug">
                      {pub.title}
                    </h3>
                    {pub.authors && (
                      <p className="mt-2 text-xs text-[var(--text-muted)]">{pub.authors}</p>
                    )}
                    <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {pub.note}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                    {pub.doiUrl ? (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundEngine.playTap()}
                        className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[var(--color-gold)] hover:text-[var(--color-accent)] transition-colors"
                      >
                        <span>DOI: {pub.doi}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs font-mono text-[var(--color-gold)]">
                        Accepted · IIPEM Proceedings 2026
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleCopyBibtex(pub.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg glass-card text-[var(--text-ink)] hover:border-[var(--color-accent)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === pub.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                          <span>BibTeX Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy BibTeX</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 4-Column Frosted Glass Honors & Academic Strip */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ACHIEVEMENTS.map((item, idx) => (
              <div
                key={item.title}
                data-scroll-plaque
                className="p-5 rounded-2xl glass-card flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  {idx === 0 ? (
                    <Trophy className="w-4 h-4 text-[var(--color-gold)]" aria-hidden="true" />
                  ) : (
                    <Award className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                  )}
                  {item.year && (
                    <span className="font-mono text-xs text-[var(--color-gold)] tabular-nums">
                      {item.year}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold text-[var(--text-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)] leading-snug">
                    {item.context}
                  </p>
                </div>
              </div>
            ))}

            <div
              data-scroll-plaque
              className="p-5 rounded-2xl glass-card flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between">
                <GraduationCap className="w-4 h-4 text-[var(--color-gold)]" aria-hidden="true" />
                <span className="font-mono text-xs text-[var(--color-gold)] tabular-nums">
                  {EDUCATION[0].score}
                </span>
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[var(--text-ink)]">
                  {EDUCATION[0].degree}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)] leading-snug">
                  {EDUCATION[0].institution} · {EDUCATION[0].period}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
