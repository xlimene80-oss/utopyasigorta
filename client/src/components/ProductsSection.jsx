import React from 'react';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  MessageCircle,
  LayoutGrid,
} from 'lucide-react';
import Button from './ui/Button';
import { ALLIANZ_CATEGORIES, FLAGSHIP_PRODUCTS } from '../data/allianzProducts';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

export default function ProductsSection({
  activeCategory = 'all',
  onSelectCategory,
  onRequestQuote,
}) {
  const { settings } = useSiteSettings();
  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '');
  const hasWhatsapp = Boolean(whatsappDigits);

  const isShowcaseAll = !activeCategory || activeCategory === 'all';

  const handleCategoryClick = (categoryId) => {
    if (onSelectCategory) {
      onSelectCategory(categoryId, { scrollToProducts: false });
    }
  };

  const handleQuoteForProduct = (product, fallbackTab = 'kasko') => {
    const targetTab = product.quoteTab || fallbackTab;
    const label = product.quoteProduct || product.title;
    if (onRequestQuote) {
      onRequestQuote(targetTab, label, product.presetFields || null);
    }
  };

  const getWhatsAppLink = (productTitle) => {
    const msg = encodeURIComponent(
      `Merhaba Ütopya Sigorta, Allianz ${productTitle} hakkında detaylı bilgi ve teklif alabilir miyim?`
    );
    return `https://wa.me/${whatsappDigits}?text=${msg}`;
  };

  const selectedCategoryObj = isShowcaseAll
    ? null
    : ALLIANZ_CATEGORIES.find((cat) => cat.id === activeCategory) || ALLIANZ_CATEGORIES[1];

  return (
    <section
      id="urunler"
      className="scroll-mt-24 py-14 md:py-20 bg-[#F4F7FA] border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-9 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFFFF] border border-[#003781]/20 text-xs font-semibold text-[#003781] shadow-warm-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#007AB3]" />
            <span>Allianz Sigorta Ürün Vitrini</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#003781] tracking-tight">
            Tüm Temel Allianz Sigorta Branşları Tek Ekranda
          </h2>
          <p className="text-sm sm:text-base text-[#414141] leading-relaxed">
            <strong>Allianz Sigorta A.Ş.</strong> ve{' '}
            <strong>Allianz Yaşam ve Emeklilik A.Ş.</strong> ürünlerini inceleyin; ilgilendiğiniz
            ürünün <strong>Teklif Al</strong> butonuna tıklayarak yukarıdaki formu o ürünle otomatik
            hazırlayın.
          </p>
        </div>

        {/* Category Filter Strip: "Tüm Branşlar (10 Ürün)" active by default */}
        <div className="bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-xs p-3 sm:p-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCategoryClick('all')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                isShowcaseAll
                  ? 'bg-[#003781] text-white border-[#003781] shadow-warm-xs'
                  : 'bg-[#F4F7FA] text-[#414141] border-border-subtle hover:border-[#003781]/40 hover:text-[#003781]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Tüm Branşlar ({FLAGSHIP_PRODUCTS.length})</span>
            </button>

            {ALLIANZ_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#003781] text-white border-[#003781] shadow-warm-xs'
                      : 'bg-[#FFFFFF] text-[#414141] border-border-subtle hover:bg-brand-primary-light hover:border-[#003781]/35 hover:text-[#003781]'
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isSelected ? 'text-white' : 'text-[#003781]'
                    }`}
                  />
                  <span>{cat.shortName || cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* VIEW 1: FLAGSHIP 10-PRODUCT FLUID SHOWCASE GRID
            6" phone (<600px): 1 col | 7" tablet (600px-767px): 2 cols | 10" tablet (768px-1023px): 3 cols | Desktop: 4-5 cols */}
        {isShowcaseAll ? (
          <div className="grid grid-cols-1 min-[600px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-5">
            {FLAGSHIP_PRODUCTS.map((product) => {
              const Icon = product.icon;
              return (
                <article
                  key={product.id}
                  className="group bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-xs hover:shadow-warm-md hover:border-[#003781]/45 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div className="p-3.5 space-y-3 flex-1 flex flex-col">
                    {/* Unique Natural-Daylight Photo with Thin #003781 Allianz Blue Frame */}
                    <div className="relative">
                      <div className="allianz-photo-frame rounded-xl overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full aspect-[16/10] object-cover rounded-lg group-hover:scale-[1.03] transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>

                      {product.badge && (
                        <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#003781]/95 text-white text-[10px] font-bold shadow-warm-xs">
                          <Icon className="w-3 h-3 shrink-0 text-[#9EDAF2]" />
                          <span>{product.badge}</span>
                        </span>
                      )}
                    </div>

                    {/* Title & Compact Summary */}
                    <div className="space-y-1.5 text-left flex-1">
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-[#003781] leading-snug group-hover:text-[#007AB3] transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-xs text-[#414141] leading-relaxed line-clamp-3">
                        {product.summary}
                      </p>
                    </div>

                    {/* Key Coverage Bullets */}
                    <ul className="space-y-1.5 pt-2 border-t border-border-subtle text-left">
                      {product.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-1.5 text-[11px] text-[#414141] leading-snug"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#007AB3] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct "Teklif Al ->" CTA */}
                  <div className="px-3.5 py-3 bg-[#F4F7FA] border-t border-border-subtle flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuoteForProduct(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[42px] rounded-xl bg-[#003781] hover:bg-[#007AB3] text-white text-xs font-bold transition-colors cursor-pointer shadow-warm-xs"
                    >
                      <span>Teklif Al</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>

                    {hasWhatsapp && (
                      <a
                        href={getWhatsAppLink(product.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${product.title} için WhatsApp`}
                        aria-label={`${product.title} için WhatsApp`}
                        className="w-9 h-9 rounded-xl bg-[#FFFFFF] hover:bg-brand-primary-light border border-[#007AB3]/35 text-[#007AB3] flex items-center justify-center shrink-0 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* VIEW 2: FILTERED SINGLE CATEGORY DETAIL VIEW */
          selectedCategoryObj && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#FFFFFF] border border-border-subtle shadow-warm-xs">
                <div className="flex items-center gap-3.5 text-left">
                  <div className="w-11 h-11 rounded-xl bg-brand-primary-light text-[#003781] flex items-center justify-center shrink-0 border border-[#003781]/20">
                    <selectedCategoryObj.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg sm:text-xl font-bold text-[#003781]">
                        {selectedCategoryObj.name}
                      </h3>
                      <span className="text-[11px] font-semibold text-[#007AB3] bg-brand-primary-light px-2.5 py-0.5 rounded-full">
                        {selectedCategoryObj.company}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#414141] mt-0.5">
                      {selectedCategoryObj.tagline}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="subtle"
                    size="sm"
                    onClick={() => handleCategoryClick('all')}
                  >
                    Tüm 10 Ürüne Dön
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    icon={ArrowRight}
                    iconPosition="right"
                    onClick={() =>
                      onRequestQuote &&
                      onRequestQuote(selectedCategoryObj.quoteTab, selectedCategoryObj.name)
                    }
                  >
                    Teklif Al
                  </Button>
                </div>
              </div>

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-5 ${
                  selectedCategoryObj.products.length >= 4
                    ? 'lg:grid-cols-4'
                    : selectedCategoryObj.products.length === 3
                    ? 'lg:grid-cols-3'
                    : 'lg:grid-cols-2 max-w-4xl mx-auto'
                }`}
              >
                {selectedCategoryObj.products.map((product) => (
                  <article
                    key={product.id}
                    className="group bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-sm hover:shadow-warm-md hover:border-[#003781]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                  >
                    <div className="p-5 space-y-4">
                      <div className="relative">
                        <div className="allianz-photo-frame rounded-xl overflow-hidden">
                          <img
                            src={product.image || selectedCategoryObj.photo}
                            alt={product.title}
                            className="w-full aspect-[16/10] object-cover rounded-lg group-hover:scale-[1.02] transition-transform duration-500"
                            loading="lazy"
                          />
                        </div>
                        {product.badge && (
                          <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-[#003781] text-white text-[11px] font-bold shadow-warm-xs">
                            {product.badge}
                          </span>
                        )}
                      </div>

                      <div className="space-y-2 text-left">
                        <h4 className="text-base sm:text-lg font-bold text-[#003781] leading-snug">
                          {product.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#414141] leading-relaxed">
                          {product.summary}
                        </p>
                      </div>

                      <ul className="space-y-2 pt-3 border-t border-border-subtle text-left">
                        {product.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-xs text-[#414141] leading-snug"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#007AB3] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="px-5 py-4 bg-[#F4F7FA] border-t border-border-subtle flex flex-col sm:flex-row gap-2.5">
                      <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        icon={ArrowRight}
                        iconPosition="right"
                        onClick={() => handleQuoteForProduct(product, selectedCategoryObj.quoteTab)}
                        className="py-2.5 font-semibold"
                      >
                        Teklif Al
                      </Button>
                      {hasWhatsapp && (
                        <a
                          href={getWhatsAppLink(product.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] hover:bg-brand-primary-light border border-[#007AB3]/35 text-xs font-semibold text-[#003781] transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 text-[#007AB3] shrink-0" />
                          <span>WhatsApp&apos;tan Sor</span>
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
