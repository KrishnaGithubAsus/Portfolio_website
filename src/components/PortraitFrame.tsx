import { useEffect, useRef, useState } from 'react';
import { Camera, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const STORAGE_KEY = 'krishna_portfolio_portrait_v1';

export function PortraitFrame() {
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) setPhotoSrc(saved);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (!result) return;
      setPhotoSrc(result);
      try {
        window.localStorage.setItem(STORAGE_KEY, result);
      } catch {
        // Keep in session state if quota exceeded
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPhotoSrc(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="inline-flex items-center gap-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload profile portrait"
      />

      <div className="relative group">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          title={photoSrc ? 'Replace portrait photo' : 'Add your portrait photo'}
          className="relative w-16 h-16 md:w-[72px] md:h-[72px] rounded-xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-elevated)] flex items-center justify-center transition-colors duration-200 hover:border-[var(--color-accent)] focus-visible:outline-none cursor-pointer"
        >
          {photoSrc ? (
            <img
              src={photoSrc}
              alt={PROFILE.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[var(--color-accent-4)]">
              <span className="font-display text-lg font-semibold tracking-tight text-[var(--text-ink)]">
                KK
              </span>
              <span className="text-[10px] font-medium text-[var(--color-accent)] mt-0.5">
                Photo
              </span>
            </div>
          )}

          <span
            aria-hidden="true"
            className="absolute inset-0 bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
          >
            <Camera className="w-4 h-4" />
          </span>
        </button>

        {photoSrc && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Remove portrait photo"
            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[var(--text-ink)] text-[var(--bg-canvas)] flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-150 hover:bg-[var(--color-accent)] hover:text-white cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      <div className="text-left">
        <p className="text-sm font-medium text-[var(--text-ink)]">
          {PROFILE.headlineRole}
        </p>
        <p className="text-sm text-[var(--text-secondary)]">
          {PROFILE.company}
        </p>
      </div>
    </div>
  );
}
