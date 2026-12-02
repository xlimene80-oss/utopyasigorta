import React, { useState } from 'react';
import {
  Car,
  ShieldAlert,
  ShieldCheck,
  HeartPulse,
  Stethoscope,
  Activity,
  Home,
  Building,
  Store,
  CheckCircle2,
  ArrowRight,
  Info,
  Sparkles
} from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState('arac');
  const [selectedProductIndex, setSelectedProductIndex] = useState(0);

  const categories = [
    { id: 'arac', name: 'Araç Sigortaları', count: 3, icon: Car },
    { id: 'saglik', name: 'Sağlık & Yaşam', count: 3, icon: HeartPulse },
    { id: 'ev', name: 'Ev & İşyeri Güvencesi', count: 3, icon: Home },
  ];

  const productsByCategory = {
    arac: [
      {
        id: 'kasko',
        title: 'Genişletilmiş Kasko',
        badge: 'En Çok Tercih Edilen',
        icon: Car,
        image: '/images/products/kasko.svg',
        shortDesc: 'Aracınız için çarpma, çalınma, doğal afet ve çekici hizmetlerini içeren tam koruma.',
        highlights: [
          'Orijinal parça değişimi ve yetkili servis onarım güvencesi',
          'Yılda sınırsız çekici ve 7/14 gün ikame araç temini',
          'Cam kırılması ve mini onarımda hasarsızlık indirimi koruması',
          'Anahtar kaybı, yanlış yakıt dolumu ve ferdi kaza teminatı',
        ],
        agencyTip:
          'Kasko yaptırırken mini onarım klozu ve ikame araç süresini ihtiyacınıza göre optimize ederek priminizi %25 düşürebiliriz.',
        targetTab: 'kasko',
      },
      {
        id: 'trafik',
        title: 'Zorunlu Trafik Sigortası',
        badge: 'Yasal Zorunluluk',
        icon: ShieldCheck,
        image: '/images/products/trafik.svg',
        shortDesc: 'Olası bir kazada karşı tarafa ve üçüncü şahıslara verilebilecek zararları teminat altına alır.',
        highlights: [
          'Karşı tarafın araç hasarları ve bedeni zararlarının yasal karşılanması',
          'Kaza tespit tutanağı ve hasar anında 7/24 kesintisiz danışmanlık',
          'Tavan fiyat garantisi ve en uygun prim analizi',
          'Mevcut hasarsızlık kademenizin korunması ve aktarımı',
        ],
        agencyTip:
          'Zorunlu trafik sigortasının tavan limitleri yükselen araç fiyatlarında yetersiz kalabilir; mutlaka İMM ile desteklenmelidir.',
        targetTab: 'trafik',
      },
      {
        id: 'imm',
        title: 'İhtiyari Mali Mesuliyet (İMM)',
        badge: 'Hayati Güvence',
        icon: ShieldAlert,
        image: '/images/products/imm.svg',
        shortDesc: 'Trafik sigortasının bittiği yerde başlayan, sınırsız limitli yüksek hasar koruması.',
        highlights: [
          'Lüks veya pahalı araçlarla yapılan kazalarda milyonluk borç riskini sıfırlar',
          'Manevi tazminat taleplerini de teminat altına alma imkanı',
          'Trafik sigortası limitlerinin üzerindeki tüm bedeni ve maddi zararları karşılar',
          'Çok küçük primlerle sınırsız koruma kalkanı',
        ],
        agencyTip:
          'Günümüz araç rayiç bedellerinde 1 adet lüks araç kazası standart trafik limitini katlar; İMM her araç sahibi için olmazsa olmazdır.',
        targetTab: 'trafik',
      },
    ],
    saglik: [
      {
        id: 'tss',
        title: 'Tamamlayıcı Sağlık Sigortası (TSS)',
        badge: 'Ekonomik & Kapsamlı',
        icon: Stethoscope,
        image: '/images/products/tss.svg',
        shortDesc: 'SGK anlaşmalı özel hastanelerde sadece 15 TL katılım payı ödeyerek A sınıfı sağlık hizmeti.',
        highlights: [
          'Yılda 8-10 seans limitsiz ayakta muayene, tahlil ve röntgen hakları',
          '%100 limitsiz yatarak tedavi, ameliyat, yoğun bakım ve oda-refakatçi',
          'Check-up, diş bakım paketi ve ücretsiz diyetisyen danışmanlığı',
          'Bekleme süresi olmadan hemen kullanabileceğiniz anlaşmalı geniş ağ',
        ],
        agencyTip:
          'Aileniz için grup indirimi ve vergi matrahından %15-%35 oranında prim indirimi avantajından faydalanabilirsiniz.',
        targetTab: 'saglik',
      },
      {
        id: 'oss',
        title: 'Özel Sağlık Sigortası (ÖSS)',
        badge: 'Prestijli Sağlık Ağı',
        icon: HeartPulse,
        image: '/images/products/oss.svg',
        shortDesc: 'Türkiye’nin en seçkin özel hastanelerinde ve isteğe bağlı yurtdışında geçerli sınırsız koruma.',
        highlights: [
          'Acıbadem, Amerikan, Florence Nightingale gibi elit hastanelerde geçerlilik',
          'Yurtiçi ve yurtdışı acil tıbbi tahliye ve tedavi desteği',
          'Kişiye özel belirlenebilen muafiyet ve limitsiz yatarak tedavi opsiyonları',
          'Doğum, rutin kontroller ve yeni doğan bebek teminatları',
        ],
        agencyTip:
          'Ömür boyu yenileme garantisi (ÖBYG) hakkı elde etmek için genç yaşta Özel Sağlık poliçesi başlatılması kritik önemdedir.',
        targetTab: 'saglik',
      },
      {
        id: 'ferdi',
        title: 'Ferdi Kaza & Hayat Sigortası',
        badge: 'Aile Kalkanı',
        icon: Activity,
        image: '/images/products/ferdi.svg',
        shortDesc: 'Beklenmedik kaza ve vefat risklerinde ailenizin yaşam standardını ve çocuklarınızın eğitimini korur.',
        highlights: [
          'Kaza sonucu vefat ve sürekli sakatlık durumunda peşin toplu tazminat',
          'Tedavi masrafları ve hastanede yatış süresince günlük nakit desteği',
          'Çocukların okul ve üniversite eğitim masraflarını garantiye alma opsiyonu',
          'Kira, kredi veya borç yükümlülüklerine karşı aileyi koruma altına alma',
        ],
        agencyTip:
          'Poliçenize deprem ve doğal afet teminatlarını ekleyerek çok cüzi bir primle ailenize tam bir finansal güvence sağlayabilirsiniz.',
        targetTab: 'saglik',
      },
    ],
    ev: [
      {
        id: 'dask',
        title: 'Zorunlu Deprem Sigortası (DASK)',
        badge: 'Yasal Zorunluluk',
        icon: Building,
        image: '/images/products/dask.svg',
        shortDesc: 'Depremin ve deprem sonucu meydana gelen yangın, tsunami ve yer kaymasının oluşturduğu hasar güvencesi.',
        highlights: [
          'Devlet güvencesiyle belirlenen azami teminat tutarına kadar bina koruması',
          'Elektrik, su ve doğalgaz abonelikleri ve tapu devirleri için zorunlu belge',
          'Hızlı hasar tespiti ve merkezi fondan doğrudan ödeme sistemi',
          'Her yıl yenilemede hasarsızlık ve erken yenileme indirimleri',
        ],
        agencyTip:
          'DASK sadece binanın kaba inşaat maliyetini karşılar; evinizin tam rayiç bedeli ve eşyalarınız için mutlaka Konut Sigortası eklenmelidir.',
        targetTab: 'konut',
      },
      {
        id: 'konut',
        title: 'Kapsamlı Konut & Eşya Sigortası',
        badge: 'Ev Huzuru',
        icon: Home,
        image: '/images/products/konut.svg',
        shortDesc: 'Evinizi ve tüm eşyalarınızı yangın, su basması, hırsızlık ve komşuluk zararlarına karşı korur.',
        highlights: [
          'Komşulara veya alt kata sızan su hasarlarında üçüncü şahıs mali mesuliyeti',
          'Kombi, klima bakımı, çilingir, cam değişimi ve acil tesisatçı hizmetleri',
          'Elektronik eşyalar, beyaz eşyalar ve kıymetli eşya çalınma teminatı',
          'Ev kullanılamaz hale gelirse geçici konaklama ve kira kaybı desteği',
        ],
        agencyTip:
          'Kiracılar sadece eşyalarını, ev sahipleri ise hem bina hem eşyalarını çok makul yıllık taksitlerle güvenceye alabilir.',
        targetTab: 'konut',
      },
      {
        id: 'isyeri',
        title: 'İşyeri & KOBİ Paket Sigortası',
        badge: 'Ticari Güvence',
        icon: Store,
        image: '/images/products/isyeri.svg',
        shortDesc: 'Dükkan, ofis, atölye ve depolarınızı ticari faaliyetinizi durdurabilecek her türlü riske karşı korur.',
        highlights: [
          'Emtia, makine, demirbaş ve bina hasarlarının eksiksiz karşılanması',
          'İş durması ve ciro kaybı durumunda sabit giderlerin tazmini',
          'İşveren mali mesuliyet ve çalışanların iş kazası güvenceleri',
          'Cam kırılması, üçüncü şahıs sorumluluk ve kasa hırsızlık teminatı',
        ],
        agencyTip:
          'İşletmenizin faaliyet alanına özel risk analizi yaparak gereksiz prim ödemenizi önlüyor, gerçek tehlikeleri teminat altına alıyoruz.',
        targetTab: 'konut',
      },
    ],
  };

  const currentProducts = productsByCategory[activeCategory];
  const activeProduct = currentProducts[selectedProductIndex] || currentProducts[0];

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

        {/* Category Pill Buttons */}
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
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Showcase Layout: Left List Selector + Right Big Card Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Column: 3 Product Selector Cards */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {currentProducts.map((prod, idx) => {
              const Icon = prod.icon;
              const isSelected = selectedProductIndex === idx;
              return (
                <div
                  key={prod.id}
                  onClick={() => handleSelectProduct(idx)}
                  className={`
                    p-5 rounded-2xl border transition-all duration-200 cursor-pointer text-left
                    ${
                      isSelected
                        ? 'bg-surface-white border-brand-primary/40 shadow-warm-md ring-2 ring-brand-primary/10'
                        : 'bg-surface-white/70 hover:bg-surface-white border-border-subtle hover:border-dark-muted/30 shadow-warm-sm'
                    }
                  `}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors relative ${
                          isSelected
                            ? 'bg-brand-primary text-white shadow-warm-sm'
                            : 'bg-surface-soft text-brand-primary'
                        }`}
                      >
                        {prod.image ? (
                          <img src={prod.image} alt="" className="w-6 h-6 object-contain" />
                        ) : (
                          <Icon className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-serif text-base font-bold text-dark">
                            {prod.title}
                          </h4>
                        </div>
                        <span className="text-[11px] font-semibold text-brand-primary">
                          {prod.badge}
                        </span>
                      </div>
                    </div>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform ${
                        isSelected ? 'text-brand-primary rotate-90' : 'text-dark-muted/50'
                      }`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-xs text-dark-muted mt-2.5 line-clamp-2 leading-relaxed">
                    {prod.shortDesc}
                  </p>
                </div>
              );
            })}

            {/* Quick summary box on left bottom */}
            <div className="mt-auto p-4 rounded-2xl bg-cream border border-border-subtle text-xs text-dark-muted flex items-start gap-2.5">
              <Info className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
              <span>
                Farklı bir poliçe ihtiyacınız mı var? Seyahat sağlık, yat, nakliyat ve mühendislik sigortaları için doğrudan temsilcimizle görüşebilirsiniz.
              </span>
            </div>
          </div>

          {/* Right Column: Detailed Active Product Showcase */}
          <div className="lg:col-span-7">
            <div className="h-full bg-surface-white rounded-3xl border border-border-subtle p-6 sm:p-8 md:p-10 shadow-warm-md flex flex-col justify-between relative overflow-hidden">
              {/* Soft decorative background tint */}
              <div
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-brand-primary-light/50 blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="space-y-6 relative">
                {/* Product Title and Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border-subtle/80">
                  <div className="space-y-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary-light px-2.5 py-1 rounded-full">
                      {activeProduct.badge}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-dark mt-1.5">
                      {activeProduct.title}
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-surface-soft border border-border-subtle flex items-center justify-center shrink-0">
                    {activeProduct.image ? (
                      <img src={activeProduct.image} alt="" className="w-7 h-7 object-contain" />
                    ) : (
                      <activeProduct.icon className="w-6 h-6 text-brand-primary" />
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm sm:text-base text-dark-muted leading-relaxed">
                  {activeProduct.shortDesc}
                </p>

                {/* Highlights List */}
                <div className="space-y-3 pt-1">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-dark/70">
                    Öne Çıkan Teminat ve Avantajlar
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeProduct.highlights.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl bg-surface-soft/60 border border-border-subtle/60 text-xs sm:text-sm text-dark font-medium leading-snug"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Acente İpucu Kutusu (Warm Expert Tip) */}
                <div className="p-4 rounded-2xl bg-brand-primary-light/50 border border-brand-primary/20 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-xl bg-brand-primary text-white flex items-center justify-center shrink-0 text-xs font-bold mt-0.5">
                    ÜS
                  </div>
                  <div className="text-xs space-y-0.5">
                    <span className="font-bold text-brand-primary block">
                      Ütopya Acente Tavsiyesi
                    </span>
                    <p className="text-dark/85 leading-relaxed font-normal">
                      "{activeProduct.agencyTip}"
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="pt-6 mt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-col gap-1 w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => handleScrollToQuoteWithProduct(activeProduct.targetTab)}
                    fullWidth
                    className="font-bold shadow-warm-sm"
                  >
                    Teklif Al
                  </Button>
                </div>
                <div className="flex flex-col gap-1 w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => window.open(`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(`${activeProduct.title} hakkında bilgi almak istiyorum.`)}`, '_blank')}
                    fullWidth
                    className="font-bold border-brand-primary/20 text-brand-primary"
                  >
                    WhatsApp'tan Sor
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
