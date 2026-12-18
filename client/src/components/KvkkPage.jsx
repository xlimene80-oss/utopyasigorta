import React from 'react';
import { ShieldCheck, ArrowLeft, Printer } from 'lucide-react';
import Button from './ui/Button';
import { useSiteSettings, normalizeTelHref } from '../context/SiteSettingsContext';

export default function KvkkPage({ onBackToSite }) {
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
  const levha = (settings.seddkLevhaNo || 'G231116-BKID').trim();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#334155] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-border-subtle">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-border-subtle text-xs sm:text-sm font-semibold text-[#0B1F41] hover:bg-[#E6F7F8] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ana Sayfaya Dön</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFFFF] border border-border-subtle text-xs sm:text-sm font-semibold text-[#334155] hover:text-[#0B1F41] transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Yazdır</span>
          </button>
        </div>

        <article className="bg-[#FFFFFF] rounded-2xl border border-border-subtle shadow-warm-sm p-6 sm:p-10 space-y-8 text-left">
          <header className="border-b border-border-subtle pb-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E6F7F8] text-[#008C97] text-xs font-bold border border-[#00A8B5]/25">
              <ShieldCheck className="w-4 h-4" />
              <span>6698 Sayılı KVKK Uyarınca Resmi Bilgilendirme</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F41] tracking-tight leading-tight">
              {agencyTitle}
            </h1>

            <h2 className="text-lg sm:text-xl font-bold text-[#008C97]">
              KİŞİSEL VERİLERİN İŞLENMESİNE İLİŞKİN AYDINLATMA METNİ
            </h2>
          </header>

          <div className="space-y-7 text-xs sm:text-sm text-[#334155] leading-relaxed">
            <section className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-[#0B1F41]">1. Veri Sorumlusu</h3>
              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-border-subtle space-y-1.5">
                <p>
                  <strong>Ünvan:</strong> {agencyTitle} (AgeSA Hayat ve Emeklilik Yetkili Acentesi)
                </p>
                <p>
                  <strong>Adres:</strong> {address}
                </p>
                {levha && (
                  <p>
                    <strong>TOBB Levha Kayıt No:</strong> {levha}
                  </p>
                )}
                <p className="flex flex-wrap gap-x-4 gap-y-1">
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

            <section className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-[#0B1F41]">
                2. İşlenen Kişisel Veriler ve Amaçları
              </h3>
              <p>
                Bireysel Emeklilik Sistemi (BES), 18 Yaş Altı Çocuğuma BES, Hayat Sigortaları,
                Tamamlayıcı Sağlık Sigortası (TSS), Ferdi Kaza ve Kurumsal Grup Emeklilik/Hayat
                teklif taleplerinizin alınması, sözleşme/poliçe düzenleme, fon dağılım danışmanlığı
                ve müşteri destek süreçlerinin yürütülmesi amacıyla kimlik, iletişim, müşteri işlem
                ve işlem güvenliği verileriniz KVKK m.5 ve m.6 hükümlerine uygun olarak
                işlenmektedir.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-[#0B1F41]">
                3. Verilerin Aktarılması
              </h3>
              <p>
                Kişisel verileriniz yalnızca yetkili acentesi olduğumuz{' '}
                <strong>AgeSA Hayat ve Emeklilik A.Ş.</strong>, Emeklilik Gözetim Merkezi (EGM),
                Sigorta Bilgi ve Gözetim Merkezi (SBM), SEDDK ve TOBB dahil yetkili kamu kurumları
                ile teknik barındırma hizmet sağlayıcılarına KVKK m.8 ve m.9 hükümlerine uygun
                olarak aktarılabilir.
              </p>
            </section>

            <section className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-bold text-[#0B1F41]">
                4. KVKK m.11 Kapsamındaki Haklarınız ve Başvuru
              </h3>
              <p>
                KVKK m.11 uyarınca kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgi talep
                etme, düzeltilmesini veya silinmesini isteme haklarınızı{' '}
                <strong>{agencyTitle}</strong>&apos;ye yazılı olarak <strong>{address}</strong>{' '}
                adresinden veya <strong>{email}</strong> e-posta adresinden başvurarak
                kullanabilirsiniz.
              </p>
            </section>
          </div>

          <footer className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B] font-medium">
            <span>Sürüm: {settings.kvkkVersion || '2.0'}</span>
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
