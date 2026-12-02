import React from 'react';
import {
  CheckCircle2,
  Sparkles,
  ArrowRight,
  MessageCircle,
  LayoutGrid,
} from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';
import { ALLIANZ_CATEGORIES } from '../data/allianzProducts';

export default function ProductsSection({
  activeCategory = 'arac',
  onSelectCategory,
  onRequestQuote,
}) {
  const whatsappNum = siteConfig.contact?.whatsapp || '905326813741';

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
    return `https://wa.me/${whatsappNum}?text=${msg}`;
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
      className="scroll-mt-20 py-16 md:py-24 bg-surface-soft/60 border-t border-border-subtle/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-surface-white border border-border-subtle text-xs font-semibold text-brand-primary shadow-warm-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
            <span>Allianz Sigorta Yetkili Acentesi Ürün Ailesi</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
            Hayatın Her Alanında Tam Kapsamlı Güvence
          </h2>
          <p className="text-sm sm:text-base text-dark-muted leading-relaxed">
            Bireysel emeklilikten araca, sağlıktan konuta ve patili dostlarınıza kadar tüm Allianz sigorta ürünlerini şeffaf teminatlar ve uzman acente danışmanlığıyla sunuyoruz.
          </p>
        </div>

        {/* ALLIANZ-STYLE 8-CATEGORY HORIZONTAL PRODUCT BAR (Matches Allianz TR Layout) */}
        <div className="bg-surface-white shadow-warm-sm rounded-3xl border border-border-subtle overflow-hidden mb-10">
          <div className="px-5 sm:px-6 py-4 border-b border-border-subtle/80 flex flex-wrap items-center justify-between gap-3 bg-[#F7FAF9]">
            <div className="flex items-center gap-2.5">
              <span className="font-serif text-lg sm:text-xl font-bold text-dark tracking-tight">
                Ürünler
              </span>
              <span className="text-xs font-semibold text-brand-primary bg-brand-primary-light px-2.5 py-0.5 rounded-full">
                8 Ana Branş
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleCategoryClick(activeCategory === 'all' ? 'arac' : 'all')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border ${
                activeCategory === 'all'
                  ? 'bg-brand-primary text-white border-brand-primary shadow-warm-xs'
                  : 'bg-surface-white text-brand-primary border-brand-primary/30 hover:bg-brand-primary-light'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{activeCategory === 'all' ? 'Kategoriye Göre Filtrele' : 'Tüm Ürünleri Göster'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-2 sm:gap-3 p-4 sm:p-5 bg-[#F2F7F6]/60">
            {ALLIANZ_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`
                    group flex items-center gap-3 px-3.5 py-3 rounded-2xl text-left transition-all duration-200 cursor-pointer border
                    ${
                      isSelected
                        ? 'bg-brand-primary text-white border-brand-primary shadow-warm-md'
                        : 'bg-surface-white text-dark border-border-subtle/80 hover:border-brand-primary/40 hover:shadow-warm-sm'
                    }
                  `}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-white/15 text-white border border-white/20'
                        : 'bg-brand-primary-light/80 text-brand-primary group-hover:bg-brand-primary group-hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5 stroke-[1.9]" />
                  </div>
                  <div className="min-w-0">
                    <span
                      className={`block text-xs sm:text-sm font-semibold leading-snug truncate ${
                        isSelected ? 'text-white' : 'text-dark group-hover:text-brand-primary'
                      }`}
                    >
                      {cat.name}
                    </span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        isSelected ? 'text-white/80' : 'text-dark-muted'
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
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 rounded-2xl bg-surface-white border border-border-subtle shadow-warm-xs">
            <div className="flex items-center gap-3.5 text-left">
              <div className="w-11 h-11 rounded-2xl bg-brand-primary-light text-brand-primary flex items-center justify-center shrink-0 border border-brand-primary/20">
                <selectedCategoryObj.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-dark">
                  {selectedCategoryObj.name}
                </h3>
                <p className="text-xs sm:text-sm text-dark-muted mt-0.5">
                  {selectedCategoryObj.tagline}
                </p>
              </div>
            </div>
            <Button
              variant="accent"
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

        {/* Product Cards Grid(s) */}
        <div className="space-y-12">
          {visibleCategories.map((category) => {
            const CatIcon = category.icon;
            return (
              <div key={category.id} className="space-y-5">
                {activeCategory === 'all' && (
                  <div className="flex items-center gap-3 pb-2 border-b border-border-subtle">
                    <div className="w-9 h-9 rounded-xl bg-brand-primary-light text-brand-primary flex items-center justify-center shrink-0">
                      <CatIcon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-dark">{category.name}</h3>
                      <p className="text-xs text-dark-muted">{category.tagline}</p>
                    </div>
                  </div>
                )}

                <div
                  className={`grid grid-cols-1 gap-6 ${
                    category.products.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {category.products.map((product) => (
                    <article
                      key={product.id}
                      className="bg-surface-white rounded-3xl border border-border-subtle shadow-warm-sm hover:shadow-warm-md hover:border-brand-primary/35 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                    >
                      <div className="p-6 space-y-4">
                        {/* Top row: Icon/Image + Badge */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-brand-primary-light/80 border border-brand-primary/15 flex items-center justify-center shrink-0 overflow-hidden p-2">
                            {product.image ? (
                              <img
                                src={product.image}
                                alt={product.title}
                                className="w-full h-full object-contain"
                                loading="lazy"
                              />
                            ) : (
                              <CatIcon className="w-6 h-6 text-brand-primary" />
                            )}
                          </div>
                          {product.badge && (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-surface-soft border border-border-subtle text-[11px] font-bold text-brand-primary">
                              {product.badge}
                            </span>
                          )}
                        </div>

                        {/* Title & Summary */}
                        <div className="space-y-2 text-left">
                          <h4 className="font-serif text-lg sm:text-xl font-bold text-dark leading-snug">
                            {product.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-dark-muted leading-relaxed">
                            {product.summary}
                          </p>
                        </div>

                        {/* Coverage Highlights */}
                        <ul className="space-y-2 pt-2 border-t border-border-subtle/70 text-left">
                          {product.highlights.map((item, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs text-dark/85 leading-snug"
                            >
                              <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Dual CTAs */}
                      <div className="px-6 py-4 bg-surface-soft/50 border-t border-border-subtle/70 flex flex-col sm:flex-row gap-2.5">
                        <Button
                          variant="accent"
                          size="sm"
                          fullWidth
                          icon={ArrowRight}
                          iconPosition="right"
                          onClick={() => handleQuoteForProduct(category, product)}
                          className="py-2.5 font-semibold"
                        >
                          Teklif Al
                        </Button>
                        <a
                          href={getWhatsAppLink(product.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface-white hover:bg-emerald-50 border border-border-subtle hover:border-emerald-300 text-xs font-semibold text-dark hover:text-emerald-700 transition-colors"
                        >
                          <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>WhatsApp&apos;tan Sor</span>
                        </a>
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
