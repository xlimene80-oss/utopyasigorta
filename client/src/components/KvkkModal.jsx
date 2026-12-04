import React, { useEffect } from 'react';
import { X, ShieldCheck, Printer } from 'lucide-react';
import Button from './ui/Button';
import { useSiteSettings, normalizeTelHref } from '../context/SiteSettingsContext';

export default function KvkkModal({ isOpen, onClose }) {
  const { settings } = useSiteSettings();

  const agencyTitle = settings.legalName || settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi';
  const address = (settings.address || '').trim();
  const phone = (settings.phone || '').trim();
  const telHref = normalizeTelHref(phone);
  const email = (settings.email || '').trim();
  const kep = (settings.kep || '').trim();
  const sicil = (settings.ticaretSicilNo || '').trim();
  const mersis = (settings.mersisNo || '').trim();
  const vergi = (settings.vergiDairesi || '').trim();
  const levha = (settings.seddkLevhaNo || '').trim();
  const agentCode = (settings.allianzAgentCode || '').trim();

  const registryParts = [
    sicil ? { label: 'Ticaret Sicil No', value: sicil } : null,
    mersis ? { label: 'MERSİS No', value: mersis } : null,
    vergi ? { label: 'Vergi Dairesi / No', value: vergi } : null,
    levha ? { label: 'SEDDK Levha No', value: levha } : null,
    agentCode ? { label: 'Allianz Bayi Kodu', value: agentCode } : null,
  ].filter(Boolean);

  const hasContactRow = Boolean(email || kep || phone);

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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-[#002252]/60 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-3xl bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#003781] text-white p-5 sm:p-6 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3.5 text-left">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/25 flex items-center justify-center text-white shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#9EDAF2] inline-block mb-1">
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
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-xs sm:text-sm text-[#414141] leading-relaxed text-left">
          <div className="p-3.5 rounded-xl bg-[#F4F7FA] border border-border-subtle text-[#414141] font-medium">
            6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) m.10 uyarınca,{' '}
            <strong>{agencyTitle}</strong> tarafından yürütülen sigorta teklif ve aracılık
            süreçlerinde kişisel verilerinizin işlenmesine, aktarılmasına ve haklarınıza ilişkin
            aydınlatma metni aşağıda sunulmuştur.
          </div>

          {/* 1. Veri Sorumlusu */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#003781] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-brand-primary-light text-[#003781] text-xs flex items-center justify-center font-bold">
                1
              </span>
              Veri Sorumlusu
            </h4>
            <div className="bg-[#F4F7FA] p-4 rounded-xl border border-border-subtle space-y-1.5 text-xs text-[#414141]">
              <p>
                <strong>Unvan:</strong> {agencyTitle}
              </p>
              {address && (
                <p>
                  <strong>Adres:</strong> {address}
                </p>
              )}
              {registryParts.length > 0 && (
                <p className="flex flex-wrap gap-x-3 gap-y-1">
                  {registryParts.map((part) => (
                    <span key={part.label}>
                      <strong>{part.label}:</strong> {part.value}
                    </span>
                  ))}
                </p>
              )}
              {hasContactRow && (
                <p className="flex flex-wrap gap-x-3 gap-y-1">
                  {email && (
                    <span>
                      <strong>E-posta:</strong>{' '}
                      <a href={`mailto:${email}`} className="text-[#003781] underline">
                        {email}
                      </a>
                    </span>
                  )}
                  {kep && (
                    <span>
                      <strong>KEP:</strong> {kep}
                    </span>
                  )}
                  {phone && (
                    <span>
                      <strong>Telefon:</strong>{' '}
                      <a href={`tel:${telHref}`} className="text-[#003781] underline">
                        {phone}
                      </a>
                    </span>
                  )}
                </p>
              )}
            </div>
          </section>

          {/* 2. İşlenen Kişisel Veriler */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#003781] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-brand-primary-light text-[#003781] text-xs flex items-center justify-center font-bold">
                2
              </span>
              İşlenen Kişisel Veriler
            </h4>
            <ul className="list-disc list-inside space-y-1 pl-1 marker:text-[#007AB3]">
              <li>
                <strong>Kimlik:</strong> Ad, soyad (teklif türüne göre doğum yılı veya T.C. kimlik numarası).
              </li>
              <li>
                <strong>İletişim:</strong> Telefon numarası ve iletilmesi halinde e-posta adresi.
              </li>
              <li>
                <strong>Müşteri İşlem:</strong> Ürün tercihi, talep/mesaj içeriği, onay zaman damgası ve referans takip numarası.
              </li>
              <li>
                <strong>Sigorta Konusu Bilgileri:</strong> Plaka, ruhsat seri no, mülk tipi veya teklif hazırlığı için paylaştığınız diğer bilgiler.
              </li>
              <li>
                <strong>İşlem Güvenliği:</strong> IP adresi, tarayıcı bilgisi, log kayıtları ve zorunlu teknik çerez verileri.
              </li>
            </ul>
          </section>

          {/* 3. İşleme Amaçları */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#003781] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-brand-primary-light text-[#003781] text-xs flex items-center justify-center font-bold">
                3
              </span>
              İşleme Amaçları
            </h4>
            <ul className="list-disc list-inside space-y-1 pl-1 marker:text-[#007AB3]">
              <li>Sigorta teklif taleplerinizin alınması, değerlendirilmesi ve yetkili sigorta şirketlerine iletilmesi,</li>
              <li>Poliçe düzenleme, yenileme, zeyil ve hasar süreçlerinde acente aracılık hizmetinin yürütülmesi,</li>
              <li>Sizinle iletişime geçilmesi, soru ve taleplerinizin yanıtlanması,</li>
              <li>Mevzuattan doğan yasal yükümlülüklerin yerine getirilmesi ve bilgi güvenliğinin sağlanması,</li>
              <li>Açık rızanız bulunması halinde kampanya ve duyuru amaçlı ticari elektronik ileti gönderilmesi.</li>
            </ul>
          </section>

          {/* 4. Hukuki Sebepler */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#003781] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-brand-primary-light text-[#003781] text-xs flex items-center justify-center font-bold">
                4
              </span>
              Hukuki Sebepler
            </h4>
            <p>
              Kişisel verileriniz KVKK m.5/2-c (sözleşmenin kurulması veya ifasıyla doğrudan ilgili
              olması), m.5/2-ç (hukuki yükümlülüğün yerine getirilmesi), m.5/2-e (bir hakkın tesisi,
              kullanılması veya korunması), m.5/2-f (meşru menfaat) ve pazarlama ile isteğe bağlı
              süreçler için m.5/1 (açık rıza) hukuki sebeplerine dayanılarak işlenmektedir.
            </p>
          </section>

          {/* 5. Verilerin Aktarılması */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#003781] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-brand-primary-light text-[#003781] text-xs flex items-center justify-center font-bold">
                5
              </span>
              Verilerin Aktarılması
            </h4>
            <p>
              Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak yalnızca yetkili acentesi
              olduğumuz <strong>Allianz Sigorta A.Ş.</strong> ve{' '}
              <strong>Allianz Yaşam ve Emeklilik A.Ş.</strong>&apos;ye, Sigorta Bilgi ve Gözetim
              Merkezi&apos;ne (SBM), SEDDK dahil yetkili kamu kurumlarına ve teknik altyapı
              hizmet sağlayıcılarına mevzuata uygun şekilde aktarılabilir.
            </p>
          </section>

          {/* 6. Toplama Yöntemi & Saklama Süresi */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#003781] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-brand-primary-light text-[#003781] text-xs flex items-center justify-center font-bold">
                6
              </span>
              Toplama Yöntemi ve Saklama Süresi
            </h4>
            <p>
              Verileriniz web sitemizdeki teklif ve hasar formları ile acente iletişim kanalları
              üzerinden otomatik veya kısmen otomatik yöntemlerle toplanır; işleme amacının ve ilgili
              mevzuatın öngördüğü süreler boyunca güvenle saklanır, sürenin sonunda silinir, yok
              edilir veya anonim hale getirilir.
            </p>
          </section>

          {/* 7. KVKK m.11 Haklarınız ve Başvuru */}
          <section className="space-y-2">
            <h4 className="font-bold text-[#003781] text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-brand-primary-light text-[#003781] text-xs flex items-center justify-center font-bold">
                7
              </span>
              KVKK m.11 Kapsamındaki Haklarınız ve Başvuru
            </h4>
            <p>
              KVKK m.11 uyarınca veri sorumlusu <strong>{agencyTitle}</strong>&apos;ye başvurarak
              verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, düzeltilmesini veya
              silinmesini isteme ve kanuna aykırı işleme nedeniyle zararın giderilmesini talep etme
              haklarına sahipsiniz.
              {address ? ` Yazılı başvurularınızı ${address} adresine` : ''}
              {email ? ` veya e-posta yoluyla ${email} adresine` : ''} iletebilirsiniz.
              Başvurularınız en geç 30 gün içinde sonuçlandırılır.
            </p>
          </section>

          <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5F6670] font-medium">
            <span>Sürüm: {settings.kvkkVersion || '1.1'}</span>
            {settings.kvkkEffectiveDate && (
              <span>Yürürlük tarihi: {settings.kvkkEffectiveDate}</span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#F4F7FA] border-t border-border-subtle flex items-center justify-between gap-4 shrink-0">
          <span className="text-xs text-[#5F6670] hidden sm:inline">{agencyTitle}</span>
          <Button variant="primary" size="sm" onClick={onClose} className="ml-auto font-semibold px-6">
            Okudum, Kapat
          </Button>
        </div>
      </div>
    </div>
  );
}
