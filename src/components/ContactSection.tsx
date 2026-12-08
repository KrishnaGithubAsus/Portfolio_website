import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, Phone, Trophy } from 'lucide-react';
import { PROFILE, RESUME_PDF_URL } from '../data/portfolioData';
import type { ColorMode, HeritageThemeId } from '../data/heritageThemes';
import { soundEngine } from '../utils/soundEngine';
import { HeritageBackdrop } from './HeritageBackdrop';

interface ContactSectionProps {
  themeId: HeritageThemeId;
  colorMode: ColorMode;
}

const COLLAB_TOPICS = ['LLM & RAG', 'Full-Stack', 'Research', 'Role / Intern'] as const;

export function ContactSection({ themeId, colorMode }: ContactSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>(COLLAB_TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [brief, setBrief] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const handleCopyEmail = async () => {
    soundEngine.playTap();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[${selectedTopic}] Collaboration with Krishna Kumar`);
    const bodyLines = [
      senderName.trim() ? `Hi Krishna, this is ${senderName.trim()}.` : 'Hi Krishna,',
      '',
      brief.trim() || `Interested in collaborating on ${selectedTopic}.`,
    ];
    return `mailto:${PROFILE.email}?subject=${subject}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleCopyBrief = async () => {
    soundEngine.playTap();
    const text = `To: ${PROFILE.email}\nTopic: ${selectedTopic}\nFrom: ${senderName.trim() || 'Guest'}\n\n${brief.trim() || `Interested in collaborating on ${selectedTopic}.`}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  const socialChannels = [
    { label: 'GitHub', href: PROFILE.links.github, icon: Github, meta: 'KrishnaGithubAsus' },
    { label: 'LinkedIn', href: PROFILE.links.linkedin, icon: Linkedin, meta: 'krishna-kumar' },
    { label: 'Kaggle', href: PROFILE.links.kaggle, icon: Trophy, meta: 'krishnakumarcsr' },
    { label: 'Resume PDF', href: RESUME_PDF_URL, icon: Download, meta: 'Download CV', download: true },
  ];

  return (
    <section
      id="contact"
      className="relative z-40 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden shadow-[0_-24px_60px_rgba(0,0,0,0.45)]"
    >
      <HeritageBackdrop themeId={themeId} colorMode={colorMode} variant="gallery" section="contact" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Frosted Glass Direct Action Hub */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-[var(--color-accent)] tabular-nums">04. Connect</p>
            <h2 className="mt-2.5 font-display text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text-ink)] leading-[1.06]">
              Let’s build together.
            </h2>

            <div className="mt-7 space-y-3">
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-xl glass-card">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0 text-sm font-medium text-[var(--text-ink)] hover:text-[var(--color-accent)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--color-accent)] shrink-0" aria-hidden="true" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[var(--text-ink)] glass-panel hover:border-[var(--color-accent)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl glass-card hover:border-[var(--color-accent)] transition-colors"
              >
                <span className="flex items-center gap-3 text-sm font-mono tabular-nums text-[var(--text-ink)]">
                  <Phone className="w-4 h-4 text-[var(--color-gold)] shrink-0" aria-hidden="true" />
                  <span>{PROFILE.phone}</span>
                </span>
                <span className="text-xs text-[var(--text-muted)]">{PROFILE.location}</span>
              </a>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {socialChannels.map((ch) => {
                const Icon = ch.icon;
                return (
                  <a
                    key={ch.label}
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    download={ch.download ? 'Krishna_Kumar_Resume.pdf' : undefined}
                    onClick={() => soundEngine.playTap()}
                    className="group p-3.5 rounded-xl glass-card hover:border-[var(--color-accent)] transition-colors flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between">
                      <Icon className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--color-accent)] transition-colors" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-ink)]">{ch.label}</p>
                      <p className="text-[11px] font-mono text-[var(--text-muted)] truncate">{ch.meta}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right Column: Frosted Glass Quick Brief Composer */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 md:p-8">
            <p className="text-sm font-medium text-[var(--text-ink)]">Pick a track &amp; send a note</p>

            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Collaboration topic">
              {COLLAB_TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => {
                      soundEngine.playTap();
                      setSelectedTopic(topic);
                    }}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[var(--color-accent)] text-white border-[var(--color-accent)]'
                        : 'glass-card text-[var(--text-secondary)] hover:border-[var(--color-accent)] hover:text-[var(--text-ink)]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-secondary)]">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your name or team"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[var(--text-ink)] bg-black/[0.12] dark:bg-black/[0.32] border border-[var(--border-hairline)] rounded-lg placeholder:text-[var(--text-muted)] focus:border-[var(--color-accent)] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-brief" className="block text-xs font-medium text-[var(--text-secondary)]">
                  Message
                </label>
                <textarea
                  id="contact-brief"
                  rows={3}
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="What are we building?"
                  className="mt-1.5 w-full px-3.5 py-2.5 text-sm text-[var(--text-ink)] bg-black/[0.12] dark:bg-black/[0.32] border border-[var(--border-hairline)] rounded-lg placeholder:text-[var(--text-muted)] focus:border-[var(--color-accent)] transition-colors resize-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildMailtoHref()}
                onClick={() => soundEngine.playTap()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white accent-gradient-cta rounded-lg hover:opacity-92 transition-opacity whitespace-nowrap"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[var(--text-ink)] glass-card hover:border-[var(--color-accent)] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedBrief ? (
                  <>
                    <Check className="w-4 h-4 text-[var(--color-accent)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Note</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
