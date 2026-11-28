import { useLanguage } from '../i18n/LanguageContext';

export function TrustStrip() {
  const { t } = useLanguage();
  const pillars = t.trust.pillars;

  return (
    <section
      aria-label={t.trust.sectionAria}
      className="bg-[var(--bg-alt)] text-[var(--text-primary)] py-12 lg:py-14 border-y border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[var(--border-subtle)]">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.id}
              className={`${index > 0 ? 'lg:pl-8' : ''} ${
                index < pillars.length - 1 ? 'lg:pr-8' : ''
              } space-y-2`}
            >
              <h2 className="font-display text-base font-semibold tracking-wide text-[var(--text-primary)]">
                {pillar.title}
              </h2>
              <p className="text-sm text-[var(--text-body)] leading-relaxed">
                {pillar.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
