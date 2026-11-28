import { useEffect, useRef, useState } from 'react';
import { Check, Palette, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { useTheme } from '../theme/ThemeContext';

export function ThemeSwitcher() {
  const { t } = useLanguage();
  const { themeId, activeTheme, themes, setThemeId } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open]);

  const activeCopy = t.themeSwitcher.themes[activeTheme.id];

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 left-5 z-40 flex flex-col items-start"
    >
      {/* Floating Theme Picker Popover */}
      {open && (
        <div
          role="dialog"
          aria-label={t.themeSwitcher.panelHeading}
          data-testid="theme-switcher-panel"
          className="mb-3 w-[calc(100vw-2.5rem)] max-w-[330px] rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl overflow-hidden"
        >
          <div className="px-4 py-3.5 border-b border-[var(--border-subtle)] flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">
                {t.themeSwitcher.panelHeading}
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-0.5 leading-snug">
                {t.themeSwitcher.panelSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.themeSwitcher.closeAria}
              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-2.5 space-y-2">
            {themes.map((option) => {
              const isSelected = option.id === themeId;
              const copy = t.themeSwitcher.themes[option.id];
              const modeLabel =
                option.mode === 'light'
                  ? t.themeSwitcher.modeLight
                  : t.themeSwitcher.modeDark;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setThemeId(option.id)}
                  aria-pressed={isSelected}
                  data-testid={`theme-option-${option.id}`}
                  className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                    isSelected
                      ? 'bg-[var(--accent-soft)] border-[var(--accent-border)]'
                      : 'bg-[var(--bg-canvas)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="inline-flex items-center -space-x-1 shrink-0"
                        aria-hidden="true"
                      >
                        {option.swatches.map((hex, idx) => (
                          <span
                            key={`${option.id}-swatch-${idx}`}
                            className="w-4 h-4 rounded-full ring-1 ring-[var(--border-strong)] shadow-xs"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <span className="font-display text-sm font-bold text-[var(--text-primary)] truncate">
                        {copy.name}
                      </span>
                    </div>

                    {isSelected ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-text)] shrink-0">
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{t.themeSwitcher.activeLabel}</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-[var(--text-muted)] shrink-0">
                        {modeLabel}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[var(--text-body)] leading-snug">
                    {copy.tagline}
                  </p>
                  <p className="text-[11px] font-mono text-[var(--text-muted)] mt-1.5">
                    {isSelected
                      ? `${modeLabel} · ${option.fontName}`
                      : option.fontName}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Compact Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={t.themeSwitcher.buttonAria}
        data-testid="theme-switcher-trigger"
        className="inline-flex items-center gap-2.5 h-12 px-4 rounded-full bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-hover)] text-[var(--text-primary)] border border-[var(--border-strong)] shadow-lg transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
      >
        <Palette
          className="w-4 h-4 text-[var(--accent-text)] shrink-0"
          aria-hidden="true"
        />
        <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
          {activeCopy.name}
        </span>
        <span
          className="inline-flex items-center -space-x-1 shrink-0"
          aria-hidden="true"
        >
          {activeTheme.swatches.map((hex, idx) => (
            <span
              key={`active-swatch-${idx}`}
              className="w-3 h-3 rounded-full ring-1 ring-[var(--border-strong)]"
              style={{ backgroundColor: hex }}
            />
          ))}
        </span>
      </button>
    </div>
  );
}
