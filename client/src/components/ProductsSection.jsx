import React, { useState, useEffect, useRef } from 'react';
import { Car, ShieldAlert, ShieldCheck, HeartPulse, Stethoscope, Activity, Home, Building, Store, CheckCircle2, ArrowRight, Info, Sparkles } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState('arac');
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);
  const quoteRef = useRef(null);

  const categories = [
    { id: 'arac', name: 'Araç Sigortaları', icon: Car },
    { id: 'saglik', name: 'Sağlık & Yaşam', icon: HeartPulse },
    { id: 'ev', name: 'Ev & İşyeri Güvencesi', icon: Home },
  ];

  // 8 product categories for the mega menu
  const megaMenuCategories = [
    { id: 'bireysel-emeklilik', name: 'Bireysel Emeklilik' },
    { id: 'arac-sigortalari', name: 'Araç Sigortaları', icon: Car },
    { id: 'ozel-saglik-sigortalari', name: 'Özel Sağlık Sigortaları', icon: Stethoscope },
    { id: 'ev-ve-isyeri-sigortalari', name: 'Ev ve İşyeri Sigortaları', icon: Building },
    { id: 'bireysel-hayat-sigortalari', name: 'Bireysel Hayat Sigortaları', icon: Activity },
    { id: 'seyahat-saglik-sigortasi', name: 'Seyahat Sağlık Sigortası', icon: HeartPulse },
    { id: 'evcil-hayvan-sigortasi', name: 'Evcil Hayvan Sigortası', icon: CheckCircle2 },
    { id: 'diğer-urunler', name: 'Diğer Ürünler', icon: Store },
  ];

  const productsByCategory = {
    arac: [
      {
        id: 'kasko',
        title: 'Genişletilmiş Kasko',
        badge: 'En Çok Terfi Edilen',
        targetTab: 'kasko',
      },
      {
        id: 'trafik',
        title: 'Zorunlu Trafik Sigortası',
        badge: 'Yasal Zorunluluk',
        targetTab: 'trafik',
      },
      {
        id: 'imm',
        title: 'İhtiyari Mali Mesuliyet (İMM)',
        badge: 'Hayati Güvence',
        targetTab: 'trafik',
      },
    ],
    saglik: [
      {
        id: 'tss',
        title: 'Tamamlayici Sağlık Sigortası (TSS)',
        badge: 'Ekonomik & Kapsamlı',
        targetTab: 'saglik',
      },
      {
        id: 'oss',
        title: 'Özel Sağlık Sigortası (ÖSS)',
        badge: 'Prestijli Sağlık Ağı',
        targetTab: 'saglik',
      },
      {
        id: 'ferdi',
        title: 'Ferdi Kaza & Hayat Sigortası',
        badge: 'Aile Kalkanı',
        targetTab: 'saglik',
      },
    ],
    ev: [
      {
        id: 'dask',
        title: 'Zorunlu Deprem Sigortası (DASK)',
        badge: 'Yasal Zorunluluk',
        targetTab: 'konut',
      },
      {
        id: 'konut',
        title: 'Kapsamlı Konut & Eşya Sigortası',
        badge: 'Ev Huzuru',
        targetTab: 'konut',
      },
      {
        id: 'isyeri',
        title: 'İşyeri & KOBİ Paket Sigortası',
        badge: 'Ticari Güvence',
        targetTab: 'konut',
      },
    ],
  };

  const handleSelectProduct = (index) => {
    setSelectedProductIndex(index);
  };

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    setSelectedProductIndex(0);
  };

  const handleScrollToQuoteWithProduct = (targetTab) => {
    const quoteElement = document.getElementById('teklif-al');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Scroll to form and auto-select product when a mega menu item is clicked
  const handleMegaMenuClick = (categoryId, productIndex) => {
    setActiveCategory(categoryId);
    setSelectedProductIndex(productIndex || 0);

    // Scroll to the quote form
    const quoteElement = document.getElementById('teklif-al');
    if (quoteElement) {
      quoteElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="urunler" className="py-16 md:py-24 bg-surface-soft/60 border-t border-border-subtle/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-surface-white border border-border-subtle text-xs font-semibold text-brand-primary shadow-warm-sm">
            <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
            <span>Kişiselleştirilmiş Güvence Çözümleri</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
            Hayatın Her Alanında Tam Kapsamlı Güvence
          </h2>
          <p className="text-sm sm:text-base text-dark-muted leading-relaxed">
            Standart paketler yerine, yaşam tarzınıza ve bütçenize tam oturan 9 farklı sigorta çözümünü Allianz güvencesi ve uzman danışmanlıkla tek noktada buluşturuyoruz.
          </p>
        </div>

        {/* Allianz-style Mega Menu under "Ürünler" */}
        <div className="bg-white shadow-warm-sm rounded-3xl overflow-hidden mb-10" style={{ border: '1px solid var(--border-subtle, #E8E2D5)' }}>
          <div className="px-6 py-4 border-b border-border-subtle/80 flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-dark tracking-tight">
              Ürünlerimiz
            </h3>
            <Button
              variant="link"
              size="sm"
              onClick={() => setActiveCategory('arac')}
              className="text-brand-primary hover:underline"
            >
              Tüm Ürünler
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 px-6 py-4">
            {megaMenuCategories.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col items-start gap-2 cursor-pointer hover:text-brand-primary transition-colors"
                onClick={() => handleMegaMenuClick(cat.id)}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-1" style={{ background: 'var(--bg-secondary, #F1EBDF)' }}>
                  {cat.icon && <cat.icon className="w-5 h-5" />}
                </div>
                <span className="text-sm font-medium text-dark/80">{cat.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Category Pill Buttons */}
          <div className="lg:col-span-1">
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-8 md:mb-10 overflow-x-auto pb-2 scrollbar-none">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isCatActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`
                      flex items-center gap-2 px-4.5 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 shrink-0 cursor-pointer
                      ${
                        isCatActive
                          ? 'bg-brand-primary text-white shadow-warm-md scale-[1.02]'
                          : 'bg-surface-white text-dark hover:bg-surface-soft border border-border-subtle'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{cat.name}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                        isCatActive ? 'bg-white/20 text-white' : 'bg-surface-soft text-dark-muted'
                      }`}
                    >
                      {cat.count || 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Products Grid */}
          <div className="lg:col-span-1">
            {/* Showcase Layout */}
            <div className="grid grid-cols-1 gap-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                const isCatActive = activeCategory === cat.id;
                const currentProducts = productsByCategory[cat.id] || [];

                return (
                  <div
                    key={cat.id}
                    className={`
                      rounded-3xl border transition-all duration-200 cursor-pointer
                      ${
                        isCatActive
                          ? 'bg-brand-primary text-white shadow-warm-md ring-2 ring-brand-primary/10'
                          : 'bg-surface-white/70 hover:bg-surface-white border border-border-subtle hover:border-dark-muted/30 shadow-warm-sm'
                      }
                    `}
                  >
                    <div className="p-5">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors relative ${
                            isCatActive ? 'bg-white text-brand-primary shadow-warm-sm' : 'bg-white text-brand-primary/60'
                          }`}
                        >
                          {Icon && <Icon className="w-5 h-5" />}
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-lg">
                            {cat.name}
                          </h4>
                          <span className="text-xs text-brand-primary/80">
                            {currentProducts.length} ürün
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-dark-muted line-clamp-2">
                        {cat.description || 'Sigorta çözümleri ve avantajları...'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick summary box */}
            <div className="mt-4 p-4 rounded-2xl bg-cream border border-border-subtle text-xs text-dark-muted flex items-start gap-2.5">
              <Info className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
              <span>
                Farklı bir poliçe ihtiyacınız mı var? Seyahat sağlık, yat, nakliat ve mühendislik sigortaları için doğrudan temsilcimizle görüşebilirsiniz.
              </span>
            </div>
          </div>
        </div>

        {/* Quick Quote Form at the bottom of products section */}
        <div className="mt-12 p-6 rounded-3xl bg-cream border border-border-subtle shadow-warm-sm">
          <h3 className="font-serif text-xl font-bold text-dark mb-4 tracking-tight">
            Hızlı Teklif Al
          </h3>
          <p className="text-sm text-dark-muted mb-4">
            İhtiyacınız olan korumayı bulmak için kısa bir form doldurun. Danışmanlarımız en uygun primleri sizin için hazırlar.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-dark-muted mb-2">
                Ad Soyad
              </label>
              <input
                type="text"
                className="w-full rounded-xl border border-border-subtle px-4 py-3 bg-surface-white text-dark placeholder:text-dark-muted focus:outline-none focus:border-brand-primary transition-colors"
                placeholder="Adınızı giriniz"
              />
            </div>
            <div>
              <label className="block text-xs text-dark-muted mb-2">
                Telefon
              </label>
              <input
                type="tel"
                className="w-full rounded-xl border border-border-subtle px-4 py-3 bg-surface-white text-dark placeholder:text-dark-muted focus:outline-none focus:border-brand-primary transition-colors"
                placeholder="Telefon numaranız"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs text-dark-muted mb-2">
                Sigorta Tipi
              </label>
              <select
                className="w-full rounded-xl border border-border-subtle px-4 py-3 bg-surface-white text-dark focus:outline-none focus:border-brand-primary transition-colors appearance-none bg-no-repeat right-4 top-1/2 transform -translate-y-1/2"
              >
                <option value="">Ürün seçiniz...</option>
                <option value="kasko">Kasko Sigortası</option>
                <option value="trafik">Zorunlu Trafik Sigortası</option>
                <option value="tss">Tamamlayıcı Sağlık Sigortası</option>
                <option value="öss">Özel Sağlık Sigortası</option>
                <option value="dask">Zorunlu Deprem Sigortası (DASK)</option>
                <option value="konut">Konut Sigortası</option>
              </select>
            </div>
          </div>
          <div className="mt-4">
            <Button
              variant="accent"
              size="lg"
              fullWidth
              onClick={() => handleScrollToQuoteWithProduct('kasko')}
              className="font-bold shadow-warm-sm"
            >
              Teklif Al
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}