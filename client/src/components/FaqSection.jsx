import React, { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall, MessageCircle } from 'lucide-react';
import {
  useSiteSettings,
  normalizeTelHref,
  normalizeWhatsAppDigits,
} from '../context/SiteSettingsContext';

export default function FaqSection() {
  const { settings } = useSiteSettings();
  const [openIndex, setOpenIndex] = useState(0);

  const phone = (settings.phone || '0541 507 88 90').trim();
  const telHref = normalizeTelHref(phone) || '+905415078890';
  const whatsappDigits = normalizeWhatsAppDigits(settings.whatsapp || phone) || '905415078890';

  const faqs = [
    {
      q: 'AgeSA Bireysel Emeklilik (BES) devlet katkısı oranı nedir ve fonlarım nasıl yönetilir?',
      a: 'Bireysel Emeklilik Sistemi kapsamında yatırdığınız katkı paylarına %20 oranında devlet katkısı eklenir. Uzman Fon Yöneticisi Volkan Özkanlı rehberliğinde ve AgeSA FonPro desteğiyle altın, hisse senedi, dış borçlanma araçları ve değişken fonlar arasından piyasa koşullarına uygun dağılım yılda 12 kez güncellenebilir.',
    },
    {
      q: '18 Yaş Altı Çocuğuma BES yaptırmanın avantajı nedir?',
      a: '0–18 yaş arasındaki her çocuk adına ayrı bir BES sözleşmesi açılabilir ve her çocuk kendi adına yıllık üst limite kadar ayrıca %20 devlet katkısından yararlanır. Küçük yaşta başlayan birikimler bileşik getiri ve doğru fon yönetimiyle üniversite ve gelecek dönemi için güçlü bir sermayeye dönüşür.',
    },
    {
      q: 'Hayat Sigortası primlerimi gelir vergisinden düşebilir miyim?',
      a: 'Evet. Ücretli çalışanlar ve beyanname veren mükellefler; kendileri, eşleri ve küçük çocukları adına ödedikleri AgeSA Hayat Sigortası (Hayata Yatırım, Hayat Güvencem vb.) primlerini yasal sınırlar dahilinde gelir vergisi matrahından indirerek %15 ile %40 arasında vergi avantajı elde edebilir.',
    },
    {
      q: 'Banka kredisi çekerken Kredim Güvende Hayat Sigortasını acentenizden yaptırabilir miyim?',
      a: 'Kesinlikle evet. Mevzuat gereği kredi bağlantılı hayat sigortanızı kredi kullandığınız bankadan yaptırma zorunluluğunuz yoktur. AgeSA Kredim Güvende Hayat Sigortası ile çok daha avantajlı primlerle aynı teminatı alabilir ve poliçenizi bankanıza ibraz edebilirsiniz.',
    },
    {
      q: 'Tamamlayıcı Sağlık Sigortası (TSS) hangi hastanelerde ve tedavilerde geçerlidir?',
      a: 'SGK güvencenizin aktif olduğu durumlarda, Türkiye genelindeki geniş anlaşmalı özel hastane ağında doktor muayenesi, tahlil, röntgen, MR gibi ayakta tedavilerde (yalnızca yasal SGK katılım payı hariç) ve ameliyat, oda-refakatçi gibi yatarak tedavilerde fark ücreti ödemeden hizmet almanızı sağlar.',
    },
    {
      q: 'Şirketler için Kurumsal Grup Emeklilik ve Grup Hayat çözümlerinde ne gibi avantajlar var?',
      a: 'İşveren katkılı Grup Emeklilik sözleşmelerinde şirketler çalışanları adına ödedikleri katkı paylarını kurumlar vergisi matrahından doğrudan gider olarak düşebilir. Grup Hayat ve Grup Ferdi Kaza poliçeleri ise çalışan bağlılığını ve kurumsal yan hak paketini güçlendirir.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const whatsappText = encodeURIComponent(
    'Merhaba Volkan Bey, AgeSA BES ve sigorta çözümleri hakkında bir sorum olacaktı.'
  );

  return (
    <section id="sss" className="py-14 md:py-20 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F7F8] border border-[#00A8B5]/25 text-xs font-bold text-[#008C97]">
            <HelpCircle className="w-3.5 h-3.5 text-[#00A8B5]" />
            <span>Şeffaf & Açık Bilgilendirme</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B1F41] tracking-tight">
            Sıkça Sorulan Sorular
          </h2>
          <p className="text-sm sm:text-base text-[#475569] max-w-xl mx-auto leading-relaxed">
            %20 devlet katkılı BES, FonPro fon yönetimi, vergi avantajlı hayat sigortaları ve
            tamamlayıcı sağlık hakkında en çok merak edilen soruları yanıtladık.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-[#FFFFFF] border-[#00A8B5]/50 shadow-warm-sm'
                    : 'bg-[#FFFFFF]/85 hover:bg-[#FFFFFF] border-border-subtle'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-4.5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-[#0B1F41] pr-2 leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#0B1F41] text-white rotate-180'
                        : 'bg-[#F8FAFC] text-[#0B1F41] border border-border-subtle'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-2 text-xs sm:text-sm text-[#334155] font-normal leading-relaxed border-t border-border-subtle">
                    <p className="max-w-3xl text-left">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Callout */}
        <div className="mt-10 p-6 rounded-2xl bg-[#FFFFFF] border border-border-subtle shadow-warm-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h4 className="text-base font-bold text-[#0B1F41]">
              Fon dağılımınız veya poliçe tercihiniz için birebir görüşmek ister misiniz?
            </h4>
            <p className="text-xs text-[#475569] mt-0.5">
              Finansal Danışman Volkan Özkanlı&apos;ya WhatsApp veya telefonla doğrudan ulaşabilirsiniz.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <a
              href={`https://wa.me/${whatsappDigits}?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A36] hover:bg-[#E54826] text-white text-xs font-bold shadow-warm-xs transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp&apos;tan Sor</span>
            </a>
            <a
              href={`tel:${telHref}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B1F41] hover:bg-[#102A54] text-white text-xs font-bold shadow-warm-xs transition-all"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#00A8B5]" />
              <span>{phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
