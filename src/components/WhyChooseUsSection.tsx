import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

interface WhyChooseUsSectionProps {
  onContactClick: () => void;
}

export function WhyChooseUsSection({ onContactClick }: WhyChooseUsSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="why-us"
      className="scroll-mt-16 bg-[var(--bg-canvas)] py-20 lg:py-24 border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
            <div>
              <p className="text-sm font-medium text-[var(--accent-text)] tracking-wide mb-2">
                {t.whyUs.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                {t.whyUs.heading}
              </h2>
            </div>

            <p className="text-base text-[var(--text-body)] leading-relaxed">
              {t.whyUs.description}
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
              >
                {t.whyUs.cta}
              </button>
            </div>
          </div>

          {/* Right Editorial Numbered Advantage List */}
          <div className="lg:col-span-7 divide-y divide-[var(--border-subtle)] border-t border-b border-[var(--border-subtle)]">
            {t.whyUs.items.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 55}>
                <div className="py-7 first:pt-6 last:pb-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                  <div className="sm:col-span-2">
                    <span className="font-mono text-sm font-medium text-[var(--accent-text)] tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-display text-xl font-bold tracking-wide text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
