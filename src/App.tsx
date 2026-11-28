import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { AboutFacilitySection } from './components/AboutFacilitySection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar, type NavSectionId } from './components/Navbar';
import { OrderProofSection } from './components/OrderProofSection';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { ProductDetailView } from './components/ProductDetailView';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { TrustStrip } from './components/TrustStrip';
import { WholesaleInquirySection } from './components/WholesaleInquirySection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { type ProductCategoryId, type ProductItem } from './data/catalog';
import { useLanguage } from './i18n/LanguageContext';
import { getLocalizedProducts } from './i18n/translations';
import { buildQuotePrefillNote, getProductById } from './utils/inquiryLogic';

const LazyCatalogPdfModal = lazy(() =>
  import('./components/CatalogPdfModal').then((module) => ({
    default: module.CatalogPdfModal,
  }))
);

const SECTION_IDS: NavSectionId[] = [
  'home',
  'products',
  'about',
  'why-us',
  'testimonials',
  'contact',
];

export default function App() {
  const { language } = useLanguage();
  const localizedProducts = useMemo(
    () => getLocalizedProducts(language),
    [language]
  );

  const [selectedProductId, setSelectedProductId] =
    useState<ProductCategoryId | null>(null);
  const [selectedInitialColorId, setSelectedInitialColorId] = useState<
    string | undefined
  >(undefined);
  const [activeCatalogProductId, setActiveCatalogProductId] =
    useState<ProductCategoryId | null>(null);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [inquiryPrefill, setInquiryPrefill] = useState<{
    product: string;
    message: string;
    version: number;
  }>({
    product: '',
    message: '',
    version: 0,
  });

  const selectedProduct = getProductById(localizedProducts, selectedProductId);
  const activeCatalogProduct =
    getProductById(localizedProducts, activeCatalogProductId) ?? null;

  const scrollToSection = useCallback((sectionId: NavSectionId) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigate = useCallback(
    (sectionId: NavSectionId) => {
      setActiveSection(sectionId);
      if (selectedProductId !== null) {
        setSelectedProductId(null);
        // Wait for home sections to remount before scrolling
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            scrollToSection(sectionId);
          });
        });
        return;
      }
      scrollToSection(sectionId);
    },
    [selectedProductId, scrollToSection]
  );

  const handleSelectProduct = useCallback(
    (id: ProductCategoryId, initialColorId?: string) => {
      setSelectedProductId(id);
      setSelectedInitialColorId(initialColorId);
      setActiveSection('products');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleOpenCatalog = useCallback((product: ProductItem) => {
    setActiveCatalogProductId(product.id);
  }, []);

  const handleRequestQuote = useCallback(
    (product: ProductItem, variantName?: string) => {
      let selectLabel: string = product.name;
      if (product.id === 'polymailer') {
        const lower = variantName?.toLowerCase() ?? '';
        selectLabel =
          lower.includes('hitam') || lower.includes('black')
            ? 'Polymailer Hitam'
            : 'Polymailer Warna';
      } else if (product.id === 'bubble-mailer') {
        selectLabel = 'Bubble Mailer (Warna / Putih)';
      } else if (product.id === 'zipper-bag') {
        selectLabel = 'Zipper Bag (Bening / Doff)';
      }
      setInquiryPrefill((prev) => ({
        product: selectLabel,
        message: buildQuotePrefillNote(product.name, variantName, language),
        version: prev.version + 1,
      }));
      handleNavigate('contact');
    },
    [handleNavigate, language]
  );

  // Track visible section while scrolling on main view
  useEffect(() => {
    if (selectedProductId !== null) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [selectedProductId]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        {selectedProduct ? (
          <ProductDetailView
            key={`${selectedProduct.id}-${selectedInitialColorId || 'default'}`}
            product={selectedProduct}
            initialColorId={selectedInitialColorId}
            onBack={() => handleNavigate('products')}
            onSelectOtherProduct={(id) => handleSelectProduct(id)}
            onRequestQuote={handleRequestQuote}
            onOpenCatalog={handleOpenCatalog}
          />
        ) : (
          <>
            <HeroSection
              onExploreProducts={() => handleNavigate('products')}
              onGetWholesalePrice={() => handleNavigate('contact')}
            />
            <TrustStrip />
            <ProductCatalogSection
              onSelectProduct={handleSelectProduct}
              onRequestQuote={handleRequestQuote}
              onOpenCatalog={handleOpenCatalog}
            />
            <AboutFacilitySection />
            <WhyChooseUsSection
              onContactClick={() => handleNavigate('contact')}
            />
            <OrderProofSection />
            <WholesaleInquirySection
              prefilledProduct={inquiryPrefill.product}
              prefilledMessage={inquiryPrefill.message}
              prefillVersion={inquiryPrefill.version}
            />
          </>
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onSelectProduct={handleSelectProduct}
      />
      <ThemeSwitcher />
      <FloatingWhatsApp />
      {activeCatalogProduct && (
        <Suspense fallback={null}>
          <LazyCatalogPdfModal
            product={activeCatalogProduct}
            onClose={() => setActiveCatalogProductId(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
