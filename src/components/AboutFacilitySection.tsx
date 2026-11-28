import { ASSETS } from '../data/catalog';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';
import { SafeImage } from './SafeImage';

export function AboutFacilitySection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="scroll-mt-16 bg-[var(--bg-alt)] py-20 lg:py-24 border-b border-[var(--border-subtle)] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 lg:space-y-20">
        {/* Top Company Profile Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-6">
            <p className="text-sm font-medium text-[var(--accent-text)] tracking-wide mb-2">
              {t.about.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
              {t.about.heading}
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-base text-[var(--text-body)] leading-relaxed">
              {t.about.description}
            </p>
          </div>
        </div>

        {/* Visual Showcase 1 & 2: Factory Machines + Bulk Bales Warehouse */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Advanced Polymailer Production Factory */}
          <Reveal className="h-full">
            <figure className="theme-card h-full bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full p-2.5 sm:p-3 bg-[var(--bg-subtle)] backdrop-blur-md border-b border-[var(--border-subtle)]">
                <SafeImage
                  src={ASSETS.factoryHero}
                  alt={t.about.factoryAlt}
                  fallbackTitle={t.about.factoryFallback}
                  className="w-full h-full object-cover rounded-xl border border-[var(--border-strong)] [box-shadow:var(--factory-frame-shadow)]"
                />
              </div>
              <figcaption className="p-6 lg:p-7 space-y-2">
                <p className="text-xs text-[var(--text-muted)]">
                  {t.about.factoryEyebrow}
                </p>
                <h3 className="font-display text-xl font-bold tracking-wide text-[var(--text-primary)]">
                  {t.about.factoryTitle}
                </h3>
                <p className="text-sm text-[var(--text-body)] leading-relaxed">
                  {t.about.factoryDescription}
                </p>
              </figcaption>
            </figure>
          </Reveal>

          {/* Card 2: Massive Bulk Sacks / Bales Warehouse */}
          <Reveal delayMs={90} className="h-full">
            <figure className="theme-card h-full bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] overflow-hidden flex flex-col">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[var(--bg-media)]">
                <SafeImage
                  src={ASSETS.warehouseBales}
                  alt={t.about.warehouseAlt}
                  fallbackTitle={t.about.warehouseFallback}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="p-6 lg:p-7 space-y-2">
                <p className="text-xs text-[var(--text-muted)]">
                  {t.about.warehouseEyebrow}
                </p>
                <h3 className="font-display text-xl font-bold tracking-wide text-[var(--text-primary)]">
                  {t.about.warehouseTitle}
                </h3>
                <p className="text-sm text-[var(--text-body)] leading-relaxed">
                  {t.about.warehouseDescription}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Target Customer Segments */}
        <div className="pt-4">
          <div className="mb-8">
            <p className="text-sm font-medium text-[var(--accent-text)] tracking-wide mb-1.5">
              {t.about.segmentsEyebrow}
            </p>
            <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">
              {t.about.segmentsHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {t.about.segments.map((segment, index) => (
              <div
                key={segment.id}
                className="theme-card bg-[var(--bg-surface)] p-5 rounded-xl border border-[var(--border-subtle)] space-y-2.5"
              >
                <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
                  0{index + 1}
                </p>
                <h4 className="font-display text-sm font-bold text-[var(--text-primary)] leading-snug">
                  {segment.title}
                </h4>
                <p className="text-xs text-[var(--text-body)] leading-relaxed">
                  {segment.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
