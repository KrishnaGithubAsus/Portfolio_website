interface ProjectVisualDiagramProps {
  projectId: string;
}

export function ProjectVisualDiagram({ projectId }: ProjectVisualDiagramProps) {
  switch (projectId) {
    case 'careeros':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32" aria-hidden="true">
          {/* Resume Node */}
          <rect x="14" y="38" width="66" height="46" rx="8" fill="var(--bg-elevated)" stroke="var(--border-hairline)" strokeWidth="1.2" />
          <line x1="26" y1="53" x2="66" y2="53" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" />
          <line x1="26" y1="63" x2="58" y2="63" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" />
          <line x1="26" y1="73" x2="48" y2="73" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" />
          <text x="47" y="102" textAnchor="middle" fontSize="9" fill="var(--text-muted)" fontFamily="var(--font-mono)">Resume</text>

          {/* Animated flow connectors */}
          <path d="M80 61 L130 38" stroke="var(--color-accent)" strokeWidth="1.5" className="svg-flow-line" fill="none" />
          <path d="M80 61 L130 84" stroke="var(--color-gold)" strokeWidth="1.5" className="svg-flow-line" fill="none" />

          {/* Hybrid Search Nodes */}
          <rect x="130" y="20" width="76" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--color-accent)" strokeWidth="1.2" />
          <text x="168" y="40" textAnchor="middle" fontSize="9.5" fill="var(--text-ink)" fontFamily="var(--font-mono)">Vector</text>

          <rect x="130" y="70" width="76" height="32" rx="7" fill="var(--bg-elevated)" stroke="var(--color-gold)" strokeWidth="1.2" />
          <text x="168" y="90" textAnchor="middle" fontSize="9.5" fill="var(--text-ink)" fontFamily="var(--font-mono)">Keyword</text>

          {/* Merge to LangGraph Agent */}
          <path d="M206 36 L256 61" stroke="var(--color-accent)" strokeWidth="1.5" className="svg-flow-line" fill="none" />
          <path d="M206 86 L256 61" stroke="var(--color-gold)" strokeWidth="1.5" className="svg-flow-line" fill="none" />

          {/* Agent & NDCG Score Ring */}
          <circle cx="294" cy="61" r="32" fill="var(--bg-elevated)" stroke="var(--color-accent)" strokeWidth="1.6" />
          <circle cx="294" cy="61" r="24" fill="none" stroke="var(--color-gold)" strokeOpacity="0.5" strokeDasharray="4 4" className="svg-slow-orbit" />
          <text x="294" y="59" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--text-ink)" fontFamily="var(--font-mono)">LangGraph</text>
          <text x="294" y="71" textAnchor="middle" fontSize="8" fill="var(--color-accent)" fontFamily="var(--font-mono)">NDCG</text>
        </svg>
      );

    case 'rag-chat-ollama':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32" aria-hidden="true">
          {/* Document Chunks */}
          <rect x="14" y="24" width="54" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
          <rect x="14" y="51" width="54" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--color-accent)" />
          <rect x="14" y="78" width="54" height="22" rx="5" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
          <text x="41" y="38" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">PDF #1</text>
          <text x="41" y="65" textAnchor="middle" fontSize="8.5" fill="var(--color-accent)" fontFamily="var(--font-mono)">Chunk K</text>
          <text x="41" y="92" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">TXT #3</text>

          <line x1="68" y1="62" x2="122" y2="62" stroke="var(--color-accent)" strokeWidth="1.5" className="svg-flow-line" />

          {/* SQLite + MiniLM Vector Store */}
          <rect x="122" y="34" width="94" height="56" rx="10" fill="var(--bg-elevated)" stroke="var(--color-gold)" strokeWidth="1.3" />
          <text x="169" y="57" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-ink)" fontFamily="var(--font-mono)">MiniLM + SQLite</text>
          <text x="169" y="73" textAnchor="middle" fontSize="8.5" fill="var(--color-gold)" fontFamily="var(--font-mono)">Cosine Top-K</text>

          <line x1="216" y1="62" x2="262" y2="62" stroke="var(--color-gold)" strokeWidth="1.5" className="svg-flow-line" />

          {/* Offline Cited Output */}
          <rect x="262" y="34" width="84" height="56" rx="10" fill="var(--bg-elevated)" stroke="var(--color-accent)" strokeWidth="1.3" />
          <text x="304" y="57" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-ink)" fontFamily="var(--font-mono)">Ollama</text>
          <text x="304" y="73" textAnchor="middle" fontSize="8.5" fill="var(--color-accent)" fontFamily="var(--font-mono)">Cited [p.4]</text>
        </svg>
      );

    case 'local-llm-playground':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32" aria-hidden="true">
          <text x="18" y="30" fontSize="9.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">Llama 3.2 1B · Quantized</text>
          <rect x="18" y="38" width="320" height="14" rx="4" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
          <rect x="18" y="38" width="232" height="14" rx="4" fill="var(--color-accent)" fillOpacity="0.88" />
          <text x="332" y="48" textAnchor="end" fontSize="8.5" fill="var(--text-ink)" fontFamily="var(--font-mono)">Latency</text>

          <text x="18" y="78" fontSize="9.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">Qwen 2.5 0.5B · Quantized</text>
          <rect x="18" y="86" width="320" height="14" rx="4" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
          <rect x="18" y="86" width="286" height="14" rx="4" fill="var(--color-gold)" fillOpacity="0.9" />
          <text x="332" y="96" textAnchor="end" fontSize="8.5" fill="var(--text-ink)" fontFamily="var(--font-mono)">tok/s</text>
        </svg>
      );

    case 'ridewave':
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32" aria-hidden="true">
          {/* Subtle grid lines */}
          <line x1="20" y1="35" x2="340" y2="35" stroke="var(--border-hairline)" strokeWidth="0.8" />
          <line x1="20" y1="65" x2="340" y2="65" stroke="var(--border-hairline)" strokeWidth="0.8" />
          <line x1="20" y1="95" x2="340" y2="95" stroke="var(--border-hairline)" strokeWidth="0.8" />
          <line x1="110" y1="15" x2="110" y2="110" stroke="var(--border-hairline)" strokeWidth="0.8" />
          <line x1="240" y1="15" x2="240" y2="110" stroke="var(--border-hairline)" strokeWidth="0.8" />

          {/* Animated Route Spline */}
          <path
            d="M 42 94 C 95 92, 118 36, 182 48 C 236 58, 266 28, 316 32"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2.4"
            className="svg-flow-line"
          />
          <circle cx="42" cy="94" r="6" fill="var(--color-gold)" />
          <circle cx="182" cy="48" r="5" fill="var(--bg-elevated)" stroke="var(--color-accent)" strokeWidth="2.2" />
          <circle cx="316" cy="32" r="6" fill="var(--color-accent)" />

          <text x="42" y="112" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">Pickup</text>
          <text x="182" y="34" textAnchor="middle" fontSize="8.5" fill="var(--color-gold)" fontFamily="var(--font-mono)">Live Sync · ~12K LOC</text>
          <text x="316" y="50" textAnchor="middle" fontSize="8.5" fill="var(--text-ink)" fontFamily="var(--font-mono)">Drop</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 124" className="w-full h-32" aria-hidden="true">
          {/* Random Forest Ensemble Tree -> FastAPI */}
          <circle cx="56" cy="28" r="9" fill="var(--bg-elevated)" stroke="var(--color-gold)" strokeWidth="1.4" />
          <circle cx="32" cy="68" r="7" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
          <circle cx="80" cy="68" r="7" fill="var(--bg-elevated)" stroke="var(--color-accent)" />
          <line x1="52" y1="36" x2="35" y2="61" stroke="var(--border-hairline)" strokeWidth="1.2" />
          <line x1="60" y1="36" x2="77" y2="61" stroke="var(--color-accent)" strokeWidth="1.4" />

          <circle cx="144" cy="28" r="9" fill="var(--bg-elevated)" stroke="var(--color-gold)" strokeWidth="1.4" />
          <circle cx="120" cy="68" r="7" fill="var(--bg-elevated)" stroke="var(--color-accent)" />
          <circle cx="168" cy="68" r="7" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
          <line x1="140" y1="36" x2="123" y2="61" stroke="var(--color-accent)" strokeWidth="1.4" />
          <line x1="148" y1="36" x2="165" y2="61" stroke="var(--border-hairline)" strokeWidth="1.2" />

          <path d="M88 68 L230 62" stroke="var(--color-accent)" strokeWidth="1.4" className="svg-flow-line" fill="none" />
          <path d="M128 68 L230 62" stroke="var(--color-gold)" strokeWidth="1.4" className="svg-flow-line" fill="none" />

          <rect x="230" y="34" width="112" height="54" rx="10" fill="var(--bg-elevated)" stroke="var(--color-accent)" strokeWidth="1.3" />
          <text x="286" y="57" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--text-ink)" fontFamily="var(--font-mono)">FastAPI + RF</text>
          <text x="286" y="72" textAnchor="middle" fontSize="8.5" fill="var(--color-gold)" fontFamily="var(--font-mono)">Premium Tier</text>
          <text x="98" y="102" textAnchor="middle" fontSize="8.5" fill="var(--text-muted)" fontFamily="var(--font-mono)">Decision Ensemble</text>
        </svg>
      );
  }
}
