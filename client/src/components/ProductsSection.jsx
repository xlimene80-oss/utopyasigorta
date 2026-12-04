import React from 'react';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  MessageCircle,
  LayoutGrid,
} from 'lucide-react';
import Button from './ui/Button';
import { ALLIANZ_CATEGORIES } from '../data/allianzProducts';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

export default function ProductsSection({
  activeCategory = 'arac',
  onSelectCategory,
  onRequestQuote,
}) {
  const { settings } = useSiteSettings();
  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '');
  const hasWhatsapp = Boolean(whatsappDigits);

  const handleCategoryClick = (categoryId) => {
    if (onSelectCategory) {
      onSelectCategory(categoryId, { scrollToProducts: false });
    }
  };

  const handleQuoteForProduct = (category, product) => {
    const targetTab = product.quoteTab || category.quoteTab || 'kasko';
    const label = product.quoteProduct || product.title;
    if (onRequestQuote) {
      onRequestQuote(targetTab, label);
    }
  };

  const getWhatsAppLink = (productTitle) => {
    const msg = encodeURIComponent(
      `Merhaba Ütopya Sigorta, Allianz ${productTitle} hakkında detaylı bilgi ve teklif alabilir miyim?`
    );
    return `https://wa.me/${whatsappDigits}?text=${msg}`;
  };

  const visibleCategories =
    activeCategory === 'all'
      ? ALLIANZ_CATEGORIES
      : ALLIANZ_CATEGORIES.filter((cat) => cat.id === activeCategory);

  const selectedCategoryObj =
    activeCategory === 'all'
      ? null
      : ALLIANZ_CATEGORIES.find((cat) => cat.id === activeCategory) || ALLIANZ_CATEGORIES[1];

  return (
    <section
      id="urunler"
      className="scroll-mt-24 py-14 md:py-20 bg-[#F4F7FA] border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFFFF] border border-[#003781]/20 text-xs font-semibold text-[#003781] shadow-warm-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#007AB3]" />
            <span>Sigorta Özellikleri ve Teminatlar</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#003781] tracking-tight">
            Allianz Sigorta Ürünleri ve Teminat Kapsamları
          </h2>
          <p className="text-sm sm:text-base text-[#414141] leading-relaxed">
            <strong>Allianz Sigorta A.Ş.</strong> ve{' '}
            <strong>Allianz Yaşam ve Emeklilik A.Ş.</strong> ürün ailelerinin tüm özelliklerini
            aşağıdan inceleyebilir, tek tıkla yukarıdaki teklif formuna geçebilirsiniz.
          </p>
        </div>

        {/* ALLIANZ-STYLE 8-CATEGORY HORIZONTAL PRODUCT BAR */}
        <div className="bg-[#FFFFFF] shadow-warm-sm rounded-2xl border border-border-subtle overflow-hidden mb-9">
          <div className="px-5 sm:px-6 py-4 border-b border-border-subtle flex flex-wrap items-center justify-between gap-3 bg-[#FFFFFF]">
            <div className="flex items-center gap-2.5">
              <span className="text-lg sm:text-xl font-bold text-[#003781] tracking-tight">
                Branşlar
              </span>
              <span className="text-xs font-semibold text-[#003781] bg-brand-primary-light px-2.5 py-0.5 rounded-full">
                8 Ana Branş
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleCategoryClick(activeCategory === 'all' ? 'arac' : 'all')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                activeCategory === 'all'
                  ? 'bg-[#003781] text-white border-[#003781] shadow-warm-xs'
                  : 'bg-[#FFFFFF] text-[#003781] border-[#003781]/30 hover:bg-brand-primary-light'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>
                {activeCategory === 'all' ? 'Branşa Göre Filtrele' : 'Tüm Ürünleri Göster'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-4 sm:p-5 bg-[#F4F7FA]/70">
            {ALLIANZ_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`
                    group flex items-center gap-3 px-3.5 py-3 rounded-xl text-left transition-all duration-200 cursor-pointer border
                    ${
                      isSelected
                        ? 'bg-[#003781] text-white border-[#003781] shadow-warm-sm'
                        : 'bg-[#FFFFFF] text-[#414141] border-border-subtle hover:border-[#003781]/40 hover:shadow-warm-xs'
                    }
                  `}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-white/15 text-white border border-white/20'
                        : 'bg-brand-primary-light text-[#003781] group-hover:bg-[#003781] group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 stroke-[1.9]" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`block text-xs sm:text-sm font-semibold leading-snug truncate ${
                        isSelected ? 'text-white' : 'text-[#414141] group-hover:text-[#003781]'
                      }`}
                    >
                      {cat.name}
                    </span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        isSelected ? 'text-white/80' : 'text-[#5F6670]'
                      }`}
                    >
                      {cat.products.length} çözüm
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Category Intro Banner */}
        {selectedCategoryObj && (
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-[#FFFFFF] border border-border-subtle shadow-warm-xs">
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
            <Button
              variant="primary"
              size="sm"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() =>
                onRequestQuote &&
                onRequestQuote(selectedCategoryObj.quoteTab, selectedCategoryObj.name)
              }
              className="shrink-0"
            >
              Bu Branşta Teklif Al
            </Button>
          </div>
        )}

        {/* Product Cards Grid(s) with Allianz Thin #003781 Framed Daylight Photos */}
        <div className="space-y-12">
          {visibleCategories.map((category) => {
            const CatIcon = category.icon;
            return (
              <div key={category.id} className="space-y-5">
                {activeCategory === 'all' && (
                  <div className="flex items-center gap-3 pb-2 border-b border-border-subtle">
                    <div className="w-9 h-9 rounded-xl bg-brand-primary-light text-[#003781] flex items-center justify-center shrink-0">
                      <CatIcon className="w-4.5 h-4.5" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-xl font-bold text-[#003781]">{category.name}</h3>
                      <p className="text-xs text-[#5F6670]">{category.tagline}</p>
                    </div>
                  </div>
                )}

                <div
                  className={`grid grid-cols-1 gap-6 ${
                    category.products.length === 2
                      ? 'md:grid-cols-2'
                      : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {category.products.map((product) => (
                    <article
                      key={product.id}
                      className="bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-sm hover:shadow-warm-md hover:border-[#003781]/40 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                    >
                      <div className="p-5 space-y-4">
                        {/* Framed Natural Daylight Photo (#003781 thin frame style) */}
                        <div className="relative">
                          <div className="allianz-photo-frame rounded-xl overflow-hidden">
                            <img
                              src={product.image || category.photo}
                              alt={product.title}
                              className="w-full aspect-[16/10] object-cover rounded-lg"
                              loading="lazy"
                            />
                          </div>
                          {product.badge && (
                            <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full bg-[#003781] text-white text-[11px] font-bold shadow-warm-xs">
                              {product.badge}
                            </span>
                          )}
                        </div>

                        {/* Title & Summary */}
                        <div className="space-y-2 text-left">
                          <h4 className="text-lg font-bold text-[#003781] leading-snug">
                            {product.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-[#414141] leading-relaxed">
                            {product.summary}
                          </p>
                        </div>

                        {/* Coverage Highlights */}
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

                      {/* CTAs */}
                      <div className="px-5 py-4 bg-[#F4F7FA] border-t border-border-subtle flex flex-col sm:flex-row gap-2.5">
                        <Button
                          variant="primary"
                          size="sm"
                          fullWidth
                          icon={ArrowRight}
                          iconPosition="right"
                          onClick={() => handleQuoteForProduct(category, product)}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
