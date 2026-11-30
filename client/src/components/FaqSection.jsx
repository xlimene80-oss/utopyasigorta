import React, { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall, MessageCircle } from 'lucide-react';
import Card from './ui/Card';
import { siteConfig } from '../config/site';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const phone = siteConfig.contact?.phone || '0532 681 37 41';
  const phoneRaw = siteConfig.contact?.phoneRaw || '+905326813741';

  const faqs = [
    {
      q: 'Acenteden sigorta yaptırmak, internetten veya şirketten doğrudan almaktan daha mı pahalı?',
      a: 'Kesinlikle hayır! Sigorta primleri şirketlerin taban/tavan tarifelerine göre belirlenir. Acentemiz Allianz Sigorta yetkili acentesi olarak doğrudan sistem üzerinden aynı veya daha avantajlı fiyatları çıkarır. Üstelik bir çağrı merkezinde dakikalarca beklemeden; hasar anında, poliçe değişikliğinde ve yenilemelerde tüm birebir uzman danışmanlık hizmetini size tamamen ücretsiz sunarız.',
    },
    {
      q: 'Kaza, yangın veya hasar anında ilk olarak kimi aramam gerekiyor?',
      a: `İlk olarak can güvenliğinizi sağlayıp tutanağınızı tutun. Ardından kesintisiz hizmet veren Ütopya Sigorta hasar destek hattımızı (${phone}) arayabilir veya fotoğrafları doğrudan acente hattımıza WhatsApp’tan gönderebilirsiniz. Temsilciniz çekici yönlendirmesini yapar, yetkili servis koordinasyonunu sağlar ve eksper dosyanızı sizin yerinize açıp takip eder.`,
    },
    {
      q: 'Tamamlayıcı Sağlık Sigortası (TSS) ile Özel Sağlık Sigortası (ÖSS) arasındaki fark nedir?',
      a: 'Tamamlayıcı Sağlık Sigortası (TSS), SGK güvencenizin geçerli olduğu anlaşmalı özel hastanelerde aradaki fark ücretini karşılar; muayenelerde sadece yasal 15 TL SGK katılım payı ödersiniz ve çok ekonomiktir. Özel Sağlık Sigortası (ÖSS) ise SGK şartı aramaksızın Acıbadem, Amerikan gibi A+ elit hastanelerde ve isteğe bağlı yurtdışında limitsiz tedavi olanağı sağlar.',
    },
    {
      q: 'Poliçemin yenileme tarihi geldiğinde beni önceden bilgilendiriyor musunuz?',
      a: 'Evet, en büyük taahhüdümüz budur. Poliçenizin bitimine 15 gün kala danışmanınız güncel fiyat ve teminatları tarar, hasarsızlık kademenizi korur ve sizin için en avantajlı teklifi hazırlar. Böylece gecikme zammı ödemez, zamansız mağduriyet yaşamazsınız.',
    },
    {
      q: 'Ödemelerde taksit imkanı var mı? Hangi kartlar geçerli?',
      a: 'Tüm anlaşmalı banka ve kredi kartlarına (Bonus, World, Maximum, Axess, CardFinans, Paraf vb.) anlaşmalı şirketlerin şartlarına göre peşin fiyatına 3 ila 9 taksit imkanı sunulmaktadır. Ayrıca kurumsal poliçelerde havale / EFT opsiyonlarımız mevcuttur.',
    },
    {
      q: 'Trafik sigortasına ek olarak İMM (İhtiyari Mali Mesuliyet) neden hayati önem taşır?',
      a: 'Zorunlu Trafik Sigortası karşı tarafa verilen hasarlarda devletin belirlediği limit kadar ödeme yapar. Ancak günümüz araç fiyatlarında lüks bir araca verilecek hasar bu limiti rahatlıkla aşabilir. Kalan yüz binlerce liralık farkı kendi cebinizden ödememek için sınırsız İMM teminatı hayat kurtarıcı bir kalkan vazifesi görür.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="sss" className="py-16 md:py-24 bg-cream relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-3 mb-12 md:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-border-subtle text-xs font-semibold text-brand-primary shadow-warm-sm">
            <HelpCircle className="w-3.5 h-3.5 text-brand-primary" />
            <span>Şeffaf & Açık Bilgilendirme</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
            Aklınıza Takılan Sorular ve Cevapları
          </h2>
          <p className="text-sm sm:text-base text-dark-muted max-w-lg mx-auto leading-relaxed">
            Poliçe seçiminde kafanızı karıştıran tüm noktaları hiçbir teknik jargona boğmadan, samimiyetle yanıtladık.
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
                      ? 'bg-surface-white border-brand-primary/30 shadow-warm-md'
                      : 'bg-surface-white/70 hover:bg-surface-white border-border-subtle shadow-warm-sm'
                  }
                `}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-4.5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-base sm:text-lg font-bold text-dark pr-2 leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-brand-primary text-white rotate-180 shadow-warm-sm'
                        : 'bg-surface-soft text-dark-muted'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-dark-muted font-normal leading-relaxed border-t border-border-subtle/50 animate-in fade-in duration-200">
                    <p className="max-w-3xl">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Can't find question callout */}
        <div className="mt-10 p-6 rounded-3xl bg-surface-soft border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="font-serif text-base font-bold text-dark">
              Başka bir sorunuz veya özel bir poliçe durumunuz mu var?
            </h4>
            <p className="text-xs text-dark-muted mt-0.5">
              Temsilcimize tek tıkla ulaşabilir, anında ücretsiz yanıt alabilirsiniz.
            </p>
          </div>
          <a
            href={`tel:${phoneRaw}`}
            className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-surface-white border border-border-subtle text-xs font-bold text-dark hover:text-brand-primary hover:border-brand-primary/40 shadow-warm-sm transition-all"
          >
            <PhoneCall className="w-3.5 h-3.5 text-brand-primary" />
            <span>{phone}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
