import { MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { buildWhatsAppInquiryUrl } from '../utils/inquiryLogic';

export function FloatingWhatsApp() {
  const { language, t } = useLanguage();
  const whatsappUrl = buildWhatsAppInquiryUrl(
    SITE_CONFIG.whatsappNumber,
    undefined,
    t.site.defaultWhatsAppGreeting,
    language
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWa.ariaLabel}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white shadow-lg border border-white/15 transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-[#60A5FA] focus-visible:outline-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-medium whitespace-nowrap">
        {t.floatingWa.label}
      </span>
    </a>
  );
}
