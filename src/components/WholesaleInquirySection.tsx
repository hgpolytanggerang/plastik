import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Headphones, MessageCircle, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useLanguage } from '../i18n/LanguageContext';
import {
  buildWhatsAppInquiryUrl,
  INITIAL_INQUIRY_STATE,
  validateWholesaleInquiry,
  type WholesaleInquiryData,
} from '../utils/inquiryLogic';

interface WholesaleInquirySectionProps {
  prefilledProduct?: string;
  prefilledMessage?: string;
  prefillVersion?: number;
}

export function WholesaleInquirySection({
  prefilledProduct,
  prefilledMessage,
  prefillVersion = 0,
}: WholesaleInquirySectionProps) {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState<WholesaleInquiryData>(
    INITIAL_INQUIRY_STATE
  );
  const [errors, setErrors] = useState<
    Partial<Record<keyof WholesaleInquiryData, string>>
  >({});
  const [submittedInquiry, setSubmittedInquiry] =
    useState<WholesaleInquiryData | null>(null);

  useEffect(() => {
    if (prefillVersion === 0) return;
    setSubmittedInquiry(null);
    setFormData((prev) => ({
      ...prev,
      topic: 'Pertanyaan Produk',
      product: prefilledProduct || prev.product,
      message: prefilledMessage || prev.message,
    }));
    setErrors((prev) => ({ ...prev, product: undefined, message: undefined }));
  }, [prefilledProduct, prefilledMessage, prefillVersion]);

  // Clear stale-language validation errors when language switches
  useEffect(() => {
    setErrors((prev) => (Object.keys(prev).length > 0 ? {} : prev));
  }, [language]);

  const handleFieldChange = (
    field: keyof WholesaleInquiryData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateWholesaleInquiry(formData, language);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedInquiry({ ...formData });
  };

  const handleResetForm = () => {
    setSubmittedInquiry(null);
    setFormData(INITIAL_INQUIRY_STATE);
    setErrors({});
  };

  const directWhatsAppUrl = buildWhatsAppInquiryUrl(
    SITE_CONFIG.whatsappNumber,
    undefined,
    t.site.defaultWhatsAppGreeting,
    language
  );

  const submittedWhatsAppUrl = submittedInquiry
    ? buildWhatsAppInquiryUrl(
        SITE_CONFIG.whatsappNumber,
        submittedInquiry,
        undefined,
        language
      )
    : directWhatsAppUrl;

  const topics = t.contact.topics;
  const activeTopicConfig =
    topics.find((item) => item.value === formData.topic) ?? topics[1];

  const submittedTopicConfig = submittedInquiry
    ? topics.find((item) => item.value === submittedInquiry.topic) ?? topics[1]
    : activeTopicConfig;

  const getProductDisplayLabel = (value: string) =>
    t.contact.productOptions.find((opt) => opt.value === value)?.label || value;

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[var(--bg-canvas)] py-20 lg:py-24 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Wholesale Ordering Pitch & Direct WhatsApp */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-medium text-[var(--accent-text)] tracking-wide">
                {t.contact.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] text-balance">
                {t.contact.heading}
              </h2>
              <p className="text-base text-[var(--text-body)] leading-relaxed">
                {t.contact.description}
              </p>
            </div>

            {/* Direct Business WhatsApp Ordering Action */}
            <div className="theme-card p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] space-y-4">
              <p className="text-xs font-medium text-[var(--accent-text)]">
                {t.contact.waCardEyebrow}
              </p>
              <p className="font-display text-lg font-bold tracking-wide">
                {t.contact.waCardTitle}
              </p>
              <p className="text-sm text-[var(--text-body)] leading-relaxed">
                {t.contact.waCardDescription}
              </p>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-5 py-3 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.contact.waCardCta}</span>
              </a>
            </div>

            {/* Contact Details Metadata */}
            <dl className="pt-2 space-y-4 text-sm border-t border-[var(--border-subtle)]">
              <div className="pt-4">
                <dt className="text-xs font-medium text-[var(--text-muted)]">
                  {t.contact.metaWaLabel}
                </dt>
                <dd className="font-mono text-[var(--text-primary)] mt-0.5 tabular-nums">
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--accent-text)] transition-colors underline-offset-4 hover:underline"
                  >
                    {SITE_CONFIG.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--text-muted)]">
                  {t.contact.metaEmailLabel}
                </dt>
                <dd className="text-[var(--text-primary)] font-medium mt-0.5">
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-[var(--accent-text)] transition-colors underline-offset-4 hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[var(--text-muted)]">
                  {t.contact.metaHoursLabel}
                </dt>
                <dd className="text-[var(--text-body)] mt-0.5">
                  {t.site.businessHours}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Customer Support Form (Complaints, Product Questions & Special Requests) */}
          <div className="lg:col-span-7">
            <div className="theme-card bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8 lg:p-10">
              {submittedInquiry ? (
                <div
                  data-testid="inquiry-confirmation"
                  className="space-y-6 py-4"
                >
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-7 h-7 text-[var(--wa-accent-text)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {t.contact.confirmHeading}
                      </h3>
                      <p className="text-sm text-[var(--text-body)] leading-relaxed">
                        {t.contact.confirmIntro(
                          submittedInquiry.name,
                          submittedTopicConfig.label
                        )}
                      </p>
                    </div>
                  </div>

                  <dl className="bg-[var(--bg-input)] rounded-xl border border-[var(--border-subtle)] divide-y divide-[var(--border-subtle)] text-sm">
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <dt className="text-[var(--text-muted)]">
                        {t.contact.confirmCategory}
                      </dt>
                      <dd className="font-medium text-[var(--accent-text)] text-right">
                        {submittedTopicConfig.label}
                      </dd>
                    </div>
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <dt className="text-[var(--text-muted)]">
                        {t.contact.confirmName}
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)] text-right">
                        {submittedInquiry.name}
                      </dd>
                    </div>
                    {submittedInquiry.company.trim() && (
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <dt className="text-[var(--text-muted)]">
                          {t.contact.confirmCompany}
                        </dt>
                        <dd className="font-medium text-[var(--text-primary)] text-right">
                          {submittedInquiry.company}
                        </dd>
                      </div>
                    )}
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <dt className="text-[var(--text-muted)]">
                        {t.contact.confirmWhatsapp}
                      </dt>
                      <dd className="font-mono text-[var(--text-primary)] text-right tabular-nums">
                        {submittedInquiry.whatsapp}
                      </dd>
                    </div>
                    <div className="px-4 py-3 flex justify-between gap-4">
                      <dt className="text-[var(--text-muted)]">
                        {t.contact.confirmProduct}
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)] text-right">
                        {getProductDisplayLabel(submittedInquiry.product)}
                      </dd>
                    </div>
                    {submittedInquiry.referenceInfo.trim() && (
                      <div className="px-4 py-3 flex justify-between gap-4">
                        <dt className="text-[var(--text-muted)]">
                          {submittedTopicConfig.referenceLabel
                            .replace(' (Opsional)', '')
                            .replace(' (Optional)', '')}
                        </dt>
                        <dd className="font-medium text-[var(--text-primary)] text-right">
                          {submittedInquiry.referenceInfo}
                        </dd>
                      </div>
                    )}
                    <div className="px-4 py-3 space-y-1">
                      <dt className="text-[var(--text-muted)]">
                        {submittedTopicConfig.messageLabel}
                      </dt>
                      <dd className="text-[var(--text-primary)] leading-relaxed">
                        {submittedInquiry.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#15803D] hover:bg-[#166534] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{t.contact.confirmSendWa}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-medium text-[var(--text-primary)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-subtle-hover)] border border-[var(--border-strong)] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {t.contact.confirmNewMessage}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label={t.contact.formAria}
                  className="space-y-5"
                >
                  <div className="pb-4 border-b border-[var(--border-subtle)] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-[var(--accent-text)] tracking-wide">
                      <Headphones className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{t.contact.formEyebrow}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                      {t.contact.formTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed">
                      {t.contact.formDescription}
                    </p>
                  </div>

                  {/* 0. Inquiry Category */}
                  <fieldset className="space-y-2">
                    <legend className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      {t.contact.topicLegend}{' '}
                      <span className="text-[var(--text-danger)]">*</span>
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {topics.map((item) => {
                        const isSelected = formData.topic === item.value;
                        return (
                          <button
                            key={item.value}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                topic: item.value,
                              }));
                              if (errors.topic) {
                                setErrors((prev) => ({
                                  ...prev,
                                  topic: undefined,
                                }));
                              }
                            }}
                            className={`flex flex-col justify-start text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] ${
                              isSelected
                                ? 'bg-[var(--accent-soft)] border-[var(--accent-border)] text-[var(--text-primary)]'
                                : 'bg-[var(--bg-input)] border-[var(--border-strong)] text-[var(--text-body)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            <span className="block text-xs font-semibold leading-snug">
                              {item.label}
                            </span>
                            <span className="block text-[11px] text-[var(--text-muted)] mt-0.5 leading-snug">
                              {item.caption}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* 1. Full Name */}
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        {t.contact.nameLabel}{' '}
                        <span className="text-[var(--text-danger)]">*</span>
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          handleFieldChange('name', e.target.value)
                        }
                        placeholder={t.contact.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'inquiry-name-error' : undefined
                        }
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[var(--bg-input)] text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)] transition-colors ${
                          errors.name
                            ? 'border-[var(--border-danger)] focus:border-[var(--border-danger)]'
                            : 'border-[var(--border-strong)] focus:border-[var(--accent-border)]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="inquiry-name-error"
                          role="alert"
                          className="text-xs text-[var(--text-danger)] mt-1.5"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* 2. WhatsApp Number */}
                    <div>
                      <label
                        htmlFor="inquiry-whatsapp"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        {t.contact.whatsappLabel}{' '}
                        <span className="text-[var(--text-danger)]">*</span>
                      </label>
                      <input
                        id="inquiry-whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        value={formData.whatsapp}
                        onChange={(e) =>
                          handleFieldChange('whatsapp', e.target.value)
                        }
                        placeholder={t.contact.whatsappPlaceholder}
                        aria-invalid={Boolean(errors.whatsapp)}
                        aria-describedby={
                          errors.whatsapp ? 'inquiry-whatsapp-error' : undefined
                        }
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[var(--bg-input)] text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)] transition-colors ${
                          errors.whatsapp
                            ? 'border-[var(--border-danger)] focus:border-[var(--border-danger)]'
                            : 'border-[var(--border-strong)] focus:border-[var(--accent-border)]'
                        }`}
                      />
                      {errors.whatsapp && (
                        <p
                          id="inquiry-whatsapp-error"
                          role="alert"
                          className="text-xs text-[var(--text-danger)] mt-1.5"
                        >
                          {errors.whatsapp}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* 3. Store / Company Name (Optional) */}
                    <div>
                      <label
                        htmlFor="inquiry-company"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        {t.contact.companyLabel}{' '}
                        <span className="text-[var(--text-muted)] font-normal text-xs">
                          {t.contact.optionalTag}
                        </span>
                      </label>
                      <input
                        id="inquiry-company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          handleFieldChange('company', e.target.value)
                        }
                        placeholder={t.contact.companyPlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-ring)] transition-colors"
                      />
                    </div>

                    {/* 4. Related Product */}
                    <div>
                      <label
                        htmlFor="inquiry-product"
                        className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                      >
                        {t.contact.productLabel}{' '}
                        <span className="text-[var(--text-danger)]">*</span>
                      </label>
                      <select
                        id="inquiry-product"
                        name="product"
                        required
                        value={formData.product}
                        onChange={(e) =>
                          handleFieldChange('product', e.target.value)
                        }
                        aria-invalid={Boolean(errors.product)}
                        aria-describedby={
                          errors.product ? 'inquiry-product-error' : undefined
                        }
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[var(--bg-input)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)] transition-colors ${
                          errors.product
                            ? 'border-[var(--border-danger)] focus:border-[var(--border-danger)]'
                            : 'border-[var(--border-strong)] focus:border-[var(--accent-border)]'
                        }`}
                      >
                        <option
                          value=""
                          className="bg-[var(--bg-surface)] text-[var(--text-muted)]"
                        >
                          {t.contact.productPlaceholder}
                        </option>
                        {t.contact.productOptions.map((option) => (
                          <option
                            key={option.value}
                            value={option.value}
                            className="bg-[var(--bg-surface)] text-[var(--text-primary)]"
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>
                      {errors.product && (
                        <p
                          id="inquiry-product-error"
                          role="alert"
                          className="text-xs text-[var(--text-danger)] mt-1.5"
                        >
                          {errors.product}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 5. Category-specific reference info */}
                  <div>
                    <label
                      htmlFor="inquiry-reference"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      {activeTopicConfig.referenceLabel}
                    </label>
                    <input
                      id="inquiry-reference"
                      name="referenceInfo"
                      type="text"
                      value={formData.referenceInfo}
                      onChange={(e) =>
                        handleFieldChange('referenceInfo', e.target.value)
                      }
                      placeholder={activeTopicConfig.referencePlaceholder}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[var(--border-strong)] bg-[var(--bg-input)] text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:border-[var(--accent-border)] focus:ring-2 focus:ring-[var(--accent-ring)] transition-colors"
                    />
                  </div>

                  {/* 6. Complaint / Question / Special Request details */}
                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-medium text-[var(--text-primary)] mb-1.5"
                    >
                      {activeTopicConfig.messageLabel}{' '}
                      <span className="text-[var(--text-danger)]">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        handleFieldChange('message', e.target.value)
                      }
                      placeholder={activeTopicConfig.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'inquiry-message-error' : undefined
                      }
                      className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-[var(--bg-input)] text-[var(--text-primary)] placeholder:text-[var(--text-placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-ring)] transition-colors resize-y ${
                        errors.message
                          ? 'border-[var(--border-danger)] focus:border-[var(--border-danger)]'
                          : 'border-[var(--border-strong)] focus:border-[var(--accent-border)]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="inquiry-message-error"
                        role="alert"
                        className="text-xs text-[var(--text-danger)] mt-1.5"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed max-w-sm">
                      {t.contact.formFooterNote}
                    </p>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-[var(--accent-fg)] bg-[var(--accent-bg)] hover:bg-[var(--accent-bg-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--accent-border)] focus-visible:outline-offset-2"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{t.contact.submitButton}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
