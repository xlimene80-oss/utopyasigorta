import React from 'react';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  MessageCircle,
  LayoutGrid,
  ShieldCheck,
} from 'lucide-react';
import { AGESA_PRODUCTS } from '../data/agesaProducts';
import { useSiteSettings, normalizeWhatsAppDigits } from '../context/SiteSettingsContext';

export default function ProductsSection({
  activeCategory = 'all',
  onSelectCategory,
  onRequestQuote,
}) {
  const { settings } = useSiteSettings();
  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || '905415078890');
  const hasWhatsapp = Boolean(whatsappDigits);

  const isShowcaseAll = !activeCategory || activeCategory === 'all';

  const visibleProducts = isShowcaseAll
    ? AGESA_PRODUCTS
    : AGESA_PRODUCTS.filter((p) => p.id === activeCategory);

  const handleCategoryClick = (categoryId) => {
    if (onSelectCategory) {
      onSelectCategory(categoryId, { scrollToProducts: false });
    }
  };

  const handleQuoteForProduct = (product) => {
    if (onRequestQuote) {
      onRequestQuote(product.id, product.title);
    }
  };

  const getWhatsAppLink = (productTitle) => {
    const msg = encodeURIComponent(
      `Merhaba Volkan Bey, web siteniz üzerinden ulaşıyorum. AgeSA "${productTitle}" hakkında detaylı bilgi ve teklif almak istiyorum.`
    );
    return `https://wa.me/${whatsappDigits}?text=${msg}`;
  };

  return (
    <section
      id="urunler"
      className="scroll-mt-24 py-14 md:py-20 bg-[#FFFFFF] border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-9 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E6F7F8] border border-[#00A8B5]/30 text-xs font-bold text-[#0B1F41]">
            <Sparkles className="w-3.5 h-3.5 text-[#00A8B5]" />
            <span>AgeSA Hayat ve Emeklilik Ürün Gamı</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F41] tracking-tight">
            Emeklilik, Hayat ve Sağlıkta Uzman Çözümler
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            <strong>AgeSA Hayat ve Emeklilik Yetkili Acentesi</strong> olarak elementer karmaşa
            yerine tamamen uzmanlık alanımız olan <strong>BES, Fon Yönetimi, Hayat, Sağlık ve
            Kurumsal Emeklilik</strong> çözümlerine odaklanıyoruz.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="bg-[#F8FAFC] rounded-2xl border border-border-subtle p-3 sm:p-4 mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCategoryClick('all')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                isShowcaseAll
                  ? 'bg-[#0B1F41] text-white border-[#0B1F41] shadow-warm-xs'
                  : 'bg-[#FFFFFF] text-[#0B1F41] border-border-subtle hover:border-[#00A8B5]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#00A8B5]" />
              <span>Tüm Hizmetlerimiz ({AGESA_PRODUCTS.length})</span>
            </button>

            {AGESA_PRODUCTS.map((prod) => {
              const Icon = prod.icon;
              const isSelected = activeCategory === prod.id;
              return (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => handleCategoryClick(prod.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0B1F41] text-white border-[#0B1F41] shadow-warm-xs'
                      : 'bg-[#FFFFFF] text-[#0B1F41] border-border-subtle hover:bg-[#E6F7F8] hover:border-[#00A8B5]/40'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0 text-[#00A8B5]" />
                  <span>{prod.shortName}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 AgeSA Products Grid (1 col mobile, 2 cols 7" tablet, 3 cols 10" tablet & desktop) */}
        <div
          className={`grid grid-cols-1 min-[600px]:grid-cols-2 ${
            visibleProducts.length === 1 ? 'max-w-2xl mx-auto min-[600px]:grid-cols-1' : 'lg:grid-cols-3'
          } gap-6`}
        >
          {visibleProducts.map((product) => {
            const Icon = product.icon;
            return (
              <article
                key={product.id}
                className="group bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-sm hover:shadow-warm-md hover:border-[#00A8B5] transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="p-5 space-y-4 flex-1 flex flex-col">
                  {/* Card Photo + Badge */}
                  <div className="relative">
                    <div className="agesa-photo-frame rounded-xl overflow-hidden p-1">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full aspect-[16/10] object-cover rounded-lg group-hover:scale-[1.03] transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>

                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1F41]/95 text-white text-[11px] font-bold shadow-warm-xs">
                      <Icon className="w-3.5 h-3.5 text-[#00A8B5] shrink-0" />
                      <span>{product.badge}</span>
                    </span>
                  </div>

                  {/* Sub-product Tags */}
                  {Array.isArray(product.tags) && product.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {product.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-md bg-[#F8FAFC] border border-border-subtle text-[11px] font-semibold text-[#008C97]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Title & Summary */}
                  <div className="space-y-2 text-left flex-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#475569]">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#00A8B5]" />
                      <span>{product.company}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B1F41] leading-snug group-hover:text-[#008C97] transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {product.summary}
                    </p>
                  </div>

                  {/* Key Highlights */}
                  <ul className="space-y-2 pt-3 border-t border-border-subtle text-left">
                    {product.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-[#0B1F41] leading-snug"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00A8B5] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Bottom Actions */}
                <div className="px-5 py-4 bg-[#F8FAFC] border-t border-border-subtle flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleQuoteForProduct(product)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer shadow-warm-xs"
                  >
                    <span>Hızlı Teklif Al</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  {hasWhatsapp && (
                    <a
                      href={getWhatsAppLink(product.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`${product.title} için WhatsApp'tan Bilgi Al`}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl bg-[#FFFFFF] hover:bg-[#E6F7F8] border border-[#00A8B5]/40 text-xs font-bold text-[#0B1F41] transition-colors shrink-0"
                    >
                      <MessageCircle className="w-4 h-4 text-[#00A8B5]" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
