import React from 'react';
import { ShieldCheck, ArrowLeft, Printer } from 'lucide-react';
import Button from './ui/Button';
import { useSiteSettings, normalizeTelHref } from '../context/SiteSettingsContext';

export default function KvkkPage({ onBackToSite }) {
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

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#414141] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-border-subtle">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-border-subtle text-xs sm:text-sm font-semibold text-[#003781] hover:bg-brand-primary-light transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfaya Dön</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-border-subtle text-xs sm:text-sm font-semibold text-[#414141] hover:text-[#003781] transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Yazdır</span>
          </button>
        </div>

        {/* Document Card */}
        <article className="bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-sm p-6 sm:p-10 space-y-8 text-left">
          <header className="border-b border-border-subtle pb-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary-light text-[#003781] text-xs font-semibold border border-[#003781]/20">
              <ShieldCheck className="w-4 h-4" />
              <span>6698 Sayılı KVKK Uyarınca Resmi Bilgilendirme</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#003781] tracking-tight leading-tight">
              {agencyTitle}
            </h1>

            <h2 className="text-lg sm:text-xl font-bold text-[#007AB3]">
              KİŞİSEL VERİLERİN İŞLENMESİNE İLİŞKİN AYDINLATMA METNİ
            </h2>
          </header>

          <div className="space-y-7 text-xs sm:text-sm text-[#414141] leading-relaxed">
            <section className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-[#003781]">1. Veri Sorumlusu</h3>
              <div className="bg-[#F4F7FA] p-4 rounded-xl border border-border-subtle space-y-1.5">
                <p>
                  <strong>Unvan:</strong> {agencyTitle}
                </p>
                {address && (
                  <p>
                    <strong>Adres:</strong> {address}
                  </p>
                )}
                {registryParts.length > 0 && (
                  <p className="flex flex-wrap gap-x-4 gap-y-1">
                    {registryParts.map((part) => (
                      <span key={part.label}>
                        <strong>{part.label}:</strong> {part.value}
                      </span>
                    ))}
                  </p>
                )}
                {hasContactRow && (
                  <p className="flex flex-wrap gap-x-4 gap-y-1">
                    {email && (
                      <span>
                        <strong>E-posta:</strong>{' '}
                        <a href={`mailto:${email}`} className="text-[#003781] underline font-semibold">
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
                        <a href={`tel:${telHref}`} className="text-[#003781] underline font-semibold">
                          {phone}
                        </a>
                      </span>
                    )}
                  </p>
                )}
              </div>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-[#003781]">
                2. İşlenen Kişisel Veriler ve Amaçları
              </h3>
              <p>
                Sigorta teklif taleplerinizin alınması, değerlendirilmesi, poliçe düzenleme,
                yenileme ve hasar aracılık süreçlerinin yürütülmesi amacıyla kimlik (ad, soyad,
                gerektiğinde T.C. kimlik no/doğum yılı), iletişim (telefon, e-posta), müşteri işlem
                (ürün tercihi, onay zaman damgası, referans no), sigorta konusu bilgileri ve işlem
                güvenliği verileri işlenmektedir.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-[#003781]">
                3. Verilerin Aktarılması
              </h3>
              <p>
                Kişisel verileriniz yalnızca yetkili acentesi olduğumuz{' '}
                <strong>Allianz Sigorta A.Ş.</strong> ve{' '}
                <strong>Allianz Yaşam ve Emeklilik A.Ş.</strong>, Sigorta Bilgi ve Gözetim Merkezi
                (SBM), SEDDK dahil yetkili kamu kurumları ve teknik barındırma hizmet sağlayıcıları
                ile KVKK m.8 ve m.9 hükümlerine uygun olarak paylaşılabilir.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-[#003781]">
                4. KVKK m.11 Kapsamındaki Haklarınız ve Başvuru
              </h3>
              <p>
                KVKK m.11 uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi talep
                etme, düzeltilmesini veya silinmesini isteme ve kanuna aykırı işleme nedeniyle
                zararın giderilmesini talep etme haklarınızı <strong>{agencyTitle}</strong>&apos;ye
                başvurarak kullanabilirsiniz.
                {address ? ` Yazılı başvurularınızı ${address} adresine` : ''}
                {email ? ` veya ${email} e-posta adresine` : ''} iletebilirsiniz.
              </p>
            </section>
          </div>

          <footer className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3 text-xs text-[#5F6670] font-medium">
            <span>Sürüm: {settings.kvkkVersion || '1.1'}</span>
            {settings.kvkkEffectiveDate && (
              <span>Yürürlük tarihi: {settings.kvkkEffectiveDate}</span>
            )}
          </footer>
        </article>

        <div className="text-center pt-2">
          <Button variant="subtle" size="md" icon={ArrowLeft} onClick={onBackToSite}>
            Ana Sayfaya Dön
          </Button>
        </div>
      </div>
    </div>
  );
}
