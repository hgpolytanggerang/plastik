import { SITE_CONFIG } from '../config/siteConfig';
import { PRODUCTS, type ProductCategoryId } from '../data/catalog';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsAppInquiryUrl } from '../utils/inquiryLogic';
import { BrandLogo } from './BrandLogo';
import type { NavSectionId } from './Navbar';

interface FooterProps {
  onNavigate: (section: NavSectionId) => void;
  onSelectProduct: (id: ProductCategoryId) => void;
}

const FOOTER_NAV_IDS: NavSectionId[] = [
  'home',
  'products',
  'about',
  'why-us',
  'testimonials',
  'contact',
];

export function Footer({ onNavigate, onSelectProduct }: FooterProps) {
  const { language, t } = useLanguage();
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppInquiryUrl(
    SITE_CONFIG.whatsappNumber,
    undefined,
    t.site.defaultWhatsAppGreeting,
    language
  );

  return (
    <footer className="bg-[var(--bg-footer)] text-[var(--text-body)] border-t border-[var(--border-subtle)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label={t.footer.brandBackAria}
              className="inline-flex items-center hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-4 rounded-sm"
            >
              <BrandLogo size="footer" />
            </button>
            <p className="text-sm text-[var(--text-body)] leading-relaxed max-w-sm">
              {t.footer.description}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {t.site.locationLabel}
            </p>
          </div>

          {/* Navigation Mirror */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
              {t.footer.navHeading}
            </h2>
            <ul className="space-y-2 text-sm">
              {FOOTER_NAV_IDS.map((sectionId) => (
                <li key={sectionId}>
                  <button
                    type="button"
                    onClick={() => onNavigate(sectionId)}
                    className="text-[var(--text-body)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    {t.nav.links[sectionId]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
              {t.footer.productsHeading}
            </h2>
            <ul className="space-y-2 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product.id)}
                    className="text-[var(--text-body)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-[var(--text-primary)]">
              {t.footer.contactHeading}
            </h2>
            <ul className="space-y-2 text-sm text-[var(--text-body)]">
              <li className="font-mono text-xs tabular-nums">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--text-primary)] transition-colors underline-offset-4 hover:underline"
                >
                  {t.footer.waOrderPrefix} ({SITE_CONFIG.salesContactName}):{' '}
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[var(--text-primary)] transition-colors underline-offset-4 hover:underline"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="text-xs text-[var(--text-muted)]">
                {t.site.businessHours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[var(--text-muted)] pb-12 sm:pb-0">
          <p>
            © {currentYear} {SITE_CONFIG.companyLegalName}.{' '}
            {t.footer.copyrightSuffix}
          </p>
          <p>{t.footer.bottomTagline}</p>
        </div>
      </div>
    </footer>
  );
}
