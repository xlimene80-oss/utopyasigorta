import React, { useEffect } from 'react';
import { X, ShieldCheck, Printer } from 'lucide-react';
import Button from './ui/Button';
import { useSiteSettings, normalizeTelHref } from '../context/SiteSettingsContext';

export default function KvkkModal({ isOpen, onClose }) {
  const { settings } = useSiteSettings();

  const agencyTitle =
    settings.legalName ||
    settings.agencyTitle ||
    'Volkan Özkanlı Sigorta Aracılık Hizmetleri';
  const address = (
    settings.address ||
    'Mücahitler Mah. 52083 Nolu Sk. Yasem İş Merkezi No: 42/111 Şehitkamil / Gaziantep'
  ).trim();
  const phone = (settings.phone || '0541 507 88 90').trim();
  const telHref = normalizeTelHref(phone) || '+905415078890';
  const email = (settings.email || 'info@volkan-ozkanli-sigorta.com').trim();
  const kep = (settings.kep || '').trim();
  const sicil = (settings.ticaretSicilNo || '').trim();
  const mersis = (settings.mersisNo || '').trim();
  const vergi = (settings.vergiDairesi || '').trim();
  const levha = (settings.seddkLevhaNo || 'G231116-BKID').trim();

  const registryParts = [
    levha ? { label: 'TOBB Levha Kayıt No', value: levha } : null,
    sicil ? { label: 'Ticaret Sicil No', value: sicil } : null,
    mersis ? { label: 'MERSİS No', value: mersis } : null,
    vergi ? { label: 'Vergi Dairesi / No', value: vergi } : null,
  ].filter(Boolean);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-[#0B1F41]/65 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-3xl bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0B1F41] text-white p-5 sm:p-6 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3.5 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#00A8B5]/20 border border-[#00A8B5]/35 flex items-center justify-center text-[#7CE7EF] shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#7CE7EF] inline-block mb-1">
                6698 Sayılı KVKK m.10 Uyarınca
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">
                Kişisel Verilerin İşlenmesine İlişkin Aydınlatma Metni
              </h3>
              <p className="text-xs text-white/85 mt-0.5">{agencyTitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer text-xs font-semibold"
              title="Yazdır"
            >
              <Printer className="w-4 h-4" />
              <span>Yazdır</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-white/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-xs sm:text-sm text-[#334155] leading-relaxed text-left">
          <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-border-subtle text-[#334155] font-medium">
            6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) m.10 uyarınca,{' '}
            <strong>{agencyTitle}</strong> (AgeSA Hayat ve Emeklilik Yetkili Acentesi) tarafından
            yürütülen bireysel emeklilik, hayat ve sağlık sigortası teklif ve aracılık süreçlerinde
            kişisel verilerinizin işlenmesine, aktarılmasına ve haklarınıza ilişkin aydınlatma metni
            aşağıda sunulmuştur.
          </div>

          {/* 1. Veri Sorumlusu */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#0B1F41] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#E6F7F8] text-[#0B1F41] text-xs flex items-center justify-center font-bold">
                1
              </span>
              Veri Sorumlusu
            </h4>
            <div className="bg-[#F8FAFC] p-4 rounded-xl border border-border-subtle space-y-1.5 text-xs text-[#334155]">
              <p>
                <strong>Ünvan:</strong> {agencyTitle}
              </p>
              <p>
                <strong>Adres:</strong> {address}
              </p>
              {registryParts.length > 0 && (
                <p className="flex flex-wrap gap-x-3 gap-y-1">
                  {registryParts.map((part) => (
                    <span key={part.label}>
                      <strong>{part.label}:</strong> {part.value}
                    </span>
                  ))}
                </p>
              )}
              <p className="flex flex-wrap gap-x-3 gap-y-1">
                <span>
                  <strong>E-posta:</strong>{' '}
                  <a href={`mailto:${email}`} className="text-[#0B1F41] underline font-semibold">
                    {email}
                  </a>
                </span>
                {kep && (
                  <span>
                    <strong>KEP:</strong> {kep}
                  </span>
                )}
                <span>
                  <strong>Telefon:</strong>{' '}
                  <a href={`tel:${telHref}`} className="text-[#0B1F41] underline font-semibold">
                    {phone}
                  </a>
                </span>
              </p>
            </div>
          </section>

          {/* 2. İşlenen Kişisel Veriler */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#0B1F41] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#E6F7F8] text-[#0B1F41] text-xs flex items-center justify-center font-bold">
                2
              </span>
              İşlenen Kişisel Veriler
            </h4>
            <ul className="list-disc list-inside space-y-1 pl-1 marker:text-[#00A8B5]">
              <li>
                <strong>Kimlik:</strong> Ad, soyad (ürün türüne göre yaş/doğum tarihi veya T.C.
                kimlik numarası).
              </li>
              <li>
                <strong>İletişim:</strong> Telefon numarası ve iletilmesi halinde e-posta adresi.
              </li>
              <li>
                <strong>Müşteri İşlem:</strong> Seçilen emeklilik/sigorta branşı, aylık birikim
                bütçesi tercihi, talep içeriği, onay zaman damgası ve kayıt referans numarası.
              </li>
              <li>
                <strong>İşlem Güvenliği:</strong> IP adresi, tarayıcı bilgisi, log kayıtları ve
                zorunlu teknik çerez verileri.
              </li>
            </ul>
          </section>

          {/* 3. İşleme Amaçları */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#0B1F41] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#E6F7F8] text-[#0B1F41] text-xs flex items-center justify-center font-bold">
                3
              </span>
              İşleme Amaçları
            </h4>
            <ul className="list-disc list-inside space-y-1 pl-1 marker:text-[#00A8B5]">
              <li>
                Bireysel Emeklilik (BES), Çocuk BES, Hayat, Tamamlayıcı Sağlık, Ferdi Kaza ve
                Kurumsal Grup teklif taleplerinizin alınması ve hazırlanması,
              </li>
              <li>
                Sözleşme/poliçe düzenleme, fon dağılım danışmanlığı, yenileme ve tazminat
                süreçlerinde acente aracılık hizmetinin yürütülmesi,
              </li>
              <li>Sizinle iletişime geçilmesi, soru ve taleplerinizin yanıtlanması,</li>
              <li>
                5684 sayılı Sigortacılık Kanunu, 4632 sayılı Bireysel Emeklilik Tasarruf ve Yatırım
                Sistemi Kanunu ve ilgili mevzuattan doğan yükümlülüklerin yerine getirilmesi.
              </li>
            </ul>
          </section>

          {/* 4. Hukuki Sebepler */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#0B1F41] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#E6F7F8] text-[#0B1F41] text-xs flex items-center justify-center font-bold">
                4
              </span>
              Hukuki Sebepler
            </h4>
            <p>
              Kişisel verileriniz KVKK m.5/2-c (sözleşmenin kurulması veya ifasıyla doğrudan ilgili
              olması), m.5/2-ç (hukuki yükümlülüğün yerine getirilmesi), m.5/2-e (bir hakkın tesisi,
              kullanılması veya korunması), m.5/2-f (meşru menfaat) ve özel nitelikli/pazarlama
              verileri bakımından m.5/1 ve m.6 kapsamında açık rızanıza dayanılarak işlenmektedir.
            </p>
          </section>

          {/* 5. Verilerin Aktarılması */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#0B1F41] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#E6F7F8] text-[#0B1F41] text-xs flex items-center justify-center font-bold">
                5
              </span>
              Verilerin Aktarılması
            </h4>
            <p>
              Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak yetkili acentesi olduğumuz{' '}
              <strong>AgeSA Hayat ve Emeklilik A.Ş.</strong>&apos;ye, Emeklilik Gözetim Merkezi
              (EGM), Sigorta Bilgi ve Gözetim Merkezi (SBM), SEDDK ve TOBB dahil yetkili kamu
              kurumlarına ve güvenli teknik altyapı sağlayıcılarına mevzuata uygun şekilde
              aktarılabilir.
            </p>
          </section>

          {/* 6. KVKK m.11 Haklarınız ve Başvuru */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#0B1F41] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-[#E6F7F8] text-[#0B1F41] text-xs flex items-center justify-center font-bold">
                6
              </span>
              KVKK m.11 Kapsamındaki Haklarınız ve Başvuru
            </h4>
            <p>
              KVKK m.11 uyarınca veri sorumlusu <strong>{agencyTitle}</strong>&apos;ye başvurarak
              verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya
              silinmesini isteme haklarına sahipsiniz. Yazılı başvurularınızı{' '}
              <strong>{address}</strong> adresine veya e-posta yoluyla <strong>{email}</strong>{' '}
              adresine iletebilirsiniz.
            </p>
          </section>

          <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B] font-medium">
            <span>Sürüm: {settings.kvkkVersion || '2.0'}</span>
            {settings.kvkkEffectiveDate && (
              <span>Yürürlük tarihi: {settings.kvkkEffectiveDate}</span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#F8FAFC] border-t border-border-subtle flex items-center justify-between gap-4 shrink-0">
          <span className="text-xs text-[#64748B] hidden sm:inline">{agencyTitle}</span>
          <Button
            variant="primary"
            size="sm"
            onClick={onClose}
            className="ml-auto font-semibold px-6"
          >
            Okudum, Kapat
          </Button>
        </div>
      </div>
    </div>
  );
}
