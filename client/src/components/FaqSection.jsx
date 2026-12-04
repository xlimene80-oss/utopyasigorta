import React, { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall, ArrowRight } from 'lucide-react';
import { useSiteSettings, normalizeTelHref } from '../context/SiteSettingsContext';

export default function FaqSection({ onScrollToQuote }) {
  const { settings } = useSiteSettings();
  const [openIndex, setOpenIndex] = useState(0);

  const phone = (settings.phone || '').trim();
  const telHref = normalizeTelHref(phone);
  const hasPhone = Boolean(phone && telHref);

  const faqs = [
    {
      q: 'Allianz Yetkili Acentesinden sigorta yaptırmak doğrudan almaktan daha mı pahalıdır?',
      a: 'Kesinlikle hayır. Allianz Sigorta A.Ş. ve Allianz Yaşam ve Emeklilik A.Ş. poliçe primleri merkezi tarife sistemi üzerinden belirlenir. Yetkili acenteniz olarak aynı veya kampanyalı avantajlı fiyatları sunar, üstelik hasar, zeyil ve yenileme süreçlerinde birebir ücretsiz danışmanlık sağlarız.',
    },
    {
      q: 'Bireysel Emeklilik Sistemi (BES) devlet katkısı oranı nedir ve altın fonu seçebilir miyim?',
      a: 'Bireysel Emeklilik Sistemi kapsamında yatırdığınız katkı paylarına %20 oranında devlet katkısı sağlanmaktadır. Allianz Yaşam ve Emeklilik BES planlarında altın ve değerli maden fonları dahil olmak üzere risk profilinize uygun fon dağılımını yılda 12 kez güncelleyebilirsiniz.',
    },
    {
      q: 'Kaza, yangın veya hasar anında ilk olarak ne yapmalıyım?',
      a: hasPhone
        ? `Öncelikle can güvenliğinizi sağlayıp gerekli acil durumlarda 112'yi arayın ve tutanağınızı tutun. Ardından ${phone} numaralı acente destek hattımızdan veya web sitemizdeki Online Hasar Bildirimi ekranından bize ulaşabilirsiniz. Ekibimiz çekici, servis ve eksper dosya takibinde birebir destek verir.`
        : "Öncelikle can güvenliğinizi sağlayıp acil durumlarda 112'yi arayın ve tutanağınızı tutun. Ardından web sitemizdeki Online Hasar Bildirimi ekranından hasar kaydınızı oluşturabilirsiniz; uzman danışmanımız dosya açılışı, çekici ve servis koordinasyonunda size birebir destek olur.",
    },
    {
      q: 'Tamamlayıcı Sağlık Sigortası (TSS) ile Özel Sağlık Sigortası (ÖSS) arasındaki fark nedir?',
      a: 'Tamamlayıcı Sağlık Sigortası (TSS), SGK güvencenizin geçerli olduğu Allianz anlaşmalı özel hastanelerde muayene ve tedavi fark ücretlerini karşılar. Özel Sağlık Sigortası (ÖSS) ise SGK şartı aramaksızın A+ hastane ağı ve isteğe bağlı yurt dışı teminatlarıyla daha geniş kapsam sunar.',
    },
    {
      q: 'Poliçemin yenileme tarihi geldiğinde bilgilendiriliyor muyum?',
      a: 'Evet. Poliçenizin vade bitiminden önce danışmanımız güncel teminat ve fiyat seçeneklerini inceleyerek sizi bilgilendirir; hasarsızlık indiriminizi korumanız ve teminatsız kalmamanız için tüm yenileme sürecini takip eder.',
    },
    {
      q: 'Trafik sigortasına ek olarak İMM (İhtiyari Mali Mesuliyet) neden önemlidir?',
      a: 'Zorunlu Trafik Sigortası karşı tarafa verilen hasarlarda yasal limitler dahilinde ödeme yapar. Güncel araç bedelleri göz önüne alındığında bu limitin aşılması durumunda doğabilecek yüksek farkları güvence altına almak için yüksek/sınırsız İMM teminatı kritik bir koruma kalkanı sunar.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const handleQuoteScroll = (e) => {
    if (hasPhone) return;
    e.preventDefault();
    if (onScrollToQuote) {
      onScrollToQuote();
    } else {
      const el = document.getElementById('teklif-al');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="sss" className="py-14 md:py-20 bg-[#FFFFFF] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary-light border border-[#003781]/20 text-xs font-semibold text-[#003781]">
            <HelpCircle className="w-3.5 h-3.5 text-[#007AB3]" />
            <span>Şeffaf & Açık Bilgilendirme</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#003781] tracking-tight">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-sm sm:text-base text-[#414141] max-w-lg mx-auto leading-relaxed">
            Sigorta branşları, %20 devlet katkılı BES ve hasar süreçleri hakkında merak edilenleri
            yalın bir dille yanıtladık.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`
                  rounded-2xl border transition-all duration-200 overflow-hidden
                  ${
                    isOpen
                      ? 'bg-[#FFFFFF] border-[#003781]/40 shadow-warm-sm'
                      : 'bg-[#F4F7FA]/70 hover:bg-[#FFFFFF] border-border-subtle'
                  }
                `}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-4.5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-[#003781] pr-2 leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#003781] text-white rotate-180'
                        : 'bg-[#FFFFFF] text-[#003781] border border-border-subtle'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-2 text-xs sm:text-sm text-[#414141] font-normal leading-relaxed border-t border-border-subtle">
                    <p className="max-w-3xl text-left">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="mt-10 p-6 rounded-2xl bg-[#F4F7FA] border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-base font-bold text-[#003781]">
              Başka bir sorunuz veya özel bir poliçe ihtiyacınız mı var?
            </h4>
            <p className="text-xs text-[#414141] mt-0.5">
              Uzman acente danışmanımıza ulaşarak ücretsiz bilgi ve teklif alabilirsiniz.
            </p>
          </div>
          <a
            href={hasPhone ? `tel:${telHref}` : '#teklif-al'}
            onClick={handleQuoteScroll}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#003781] text-white text-xs font-bold hover:bg-[#002860] shadow-warm-xs transition-all shrink-0"
          >
            {hasPhone ? (
              <>
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{phone}</span>
              </>
            ) : (
              <>
                <span>Teklif Formuna Git</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </a>
        </div>
      </div>
    </section>
  );
}
