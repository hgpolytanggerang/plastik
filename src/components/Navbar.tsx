import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';

export type NavSectionId =
  | 'home'
  | 'products'
  | 'about'
  | 'why-us'
  | 'testimonials'
  | 'contact';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const NAV_SECTION_IDS: NavSectionId[] = [
  'home',
  'products',
  'about',
  'why-us',
  'testimonials',
  'contact',
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const handleNavClick = (section: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-subtle)] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          aria-label={t.nav.brandAria}
          className="inline-flex items-center shrink-0 hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-4 rounded-sm"
        >
          <BrandLogo size="navbar" />
        </a>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label={t.nav.mainAria}
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-[var(--text-body)]"
        >
          {NAV_SECTION_IDS.map((sectionId) => {
            const isActive = activeSection === sectionId;
            return (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(sectionId);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-4 rounded-sm ${
                  isActive
                    ? 'text-[var(--text-primary)] font-semibold after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:bg-[var(--accent-bg)]'
                    : 'hover:text-[var(--text-primary)]'
                }`}
              >
                {t.nav.links[sectionId]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary Action + Top-Right ID/EN Language Switcher + Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="hidden lg:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
          >
            {t.nav.cta}
          </button>

          {/* Compact Segmented Language Toggle (ID / EN) */}
          <div
            role="group"
            aria-label={t.nav.languageGroupAria}
            data-testid="language-switcher"
            className="inline-flex items-center gap-0.5 p-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-strong)] shrink-0"
          >
            <Globe
              className="w-3.5 h-3.5 text-[var(--accent-text)] ml-1.5 mr-1 shrink-0 hidden sm:block"
              aria-hidden="true"
            />
            <button
              type="button"
              onClick={() => setLanguage('id')}
              aria-pressed={language === 'id'}
              aria-label={t.nav.switchToIdAria}
              className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                language === 'id'
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)] shadow-xs'
                  : 'text-[var(--text-body)] hover:text-[var(--text-primary)]'
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              aria-label={t.nav.switchToEnAria}
              className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                language === 'en'
                  ? 'bg-[var(--accent-bg)] text-[var(--accent-fg)] shadow-xs'
                  : 'text-[var(--text-body)] hover:text-[var(--text-primary)]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria
            }
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--text-primary)] hover:bg-[var(--bg-subtle-hover)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label={t.nav.mobileAria}
          className="md:hidden bg-[var(--bg-alt)] border-t border-[var(--border-subtle)] px-4 pt-3 pb-5 space-y-1 shadow-xl"
        >
          {NAV_SECTION_IDS.map((sectionId) => {
            const isActive = activeSection === sectionId;
            return (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(sectionId);
                }}
                className={`block px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-text)] font-semibold'
                    : 'text-[var(--text-body)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.nav.links[sectionId]}
              </a>
            );
          })}
          <div className="pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 px-4 text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] rounded-lg transition-colors cursor-pointer"
            >
              {t.nav.cta}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
