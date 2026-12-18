import React from 'react';
import { Cookie, ArrowLeft, Printer, Sliders } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';
import { useSiteSettings } from '../context/SiteSettingsContext';

export default function CookiePolicyPage({ onBackToSite, onOpenPreferences }) {
  const { settings } = useSiteSettings();
  const meta = siteConfig.legalMetadata || {};
  const agencyTitle = settings.legalName || settings.agencyTitle || siteConfig.agency.title;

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
              <Cookie className="w-4 h-4" />
              <span>Şeffaf Çerez Politikası</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B1F41] tracking-tight leading-tight">
              {agencyTitle}
            </h1>

            <h2 className="text-lg sm:text-xl font-bold text-[#008C97]">
              ÇEREZ (COOKIE) AYDINLATMA VE YÖNETİM POLİTİKASI
            </h2>
          </header>

          <div className="space-y-6 text-xs sm:text-sm text-[#334155] leading-relaxed">
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-border-subtle">
              <strong>Önemli Güvencemiz:</strong> Web sitemizde üçüncü taraf reklam ağı, çapraz site
              takipçisi veya harici analitik çerez <strong>bulunmamaktadır</strong>. Yalnızca
              sitenin teknik güvenliği, tercih hatırlama ve PWA performansı için zorunlu yerel
              depolama kullanılır.
            </div>

            <div className="overflow-x-auto border border-border-subtle rounded-xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F8FAFC] border-b border-border-subtle text-[#0B1F41] font-bold">
                    <th className="p-3">Tanımlayıcı</th>
                    <th className="p-3">Kategori</th>
                    <th className="p-3">Amaç</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle bg-[#FFFFFF] text-[#334155]">
                  <tr>
                    <td className="p-3 font-mono font-semibold text-[#0B1F41]">
                      vssigorta_cookie_preferences
                    </td>
                    <td className="p-3">Zorunlu / Tercih</td>
                    <td className="p-3">Çerez tercihlerinizin hatırlanmasını sağlar.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-semibold text-[#0B1F41]">
                      vssigorta_admin_token
                    </td>
                    <td className="p-3">Zorunlu / Güvenlik</td>
                    <td className="p-3">Yalnızca yetkili acente yöneticisinin oturum güvenliği içindir.</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-mono font-semibold text-[#0B1F41]">
                      vssigorta-pwa-v5-*
                    </td>
                    <td className="p-3">Zorunlu / Performans</td>
                    <td className="p-3">PWA hızlı açılış ve çevrimdışı önbellek için statik dosyaları saklar.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-[#E6F7F8]/70 border border-[#00A8B5]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h5 className="font-bold text-[#0B1F41] text-sm">Çerez Tercihlerinizi Güncelleyin</h5>
                <p className="text-xs text-[#334155] mt-0.5">
                  Saklama tercihlerinizi dilediğiniz zaman yeniden düzenleyebilirsiniz.
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                icon={Sliders}
                onClick={onOpenPreferences}
                className="shrink-0 font-semibold"
              >
                Çerez Tercihlerini Yönet
              </Button>
            </div>
          </div>

          <footer className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B] font-medium">
            <span>Sürüm: {meta.cookiePolicyVersion || '2.0'}</span>
          </footer>
        </article>
      </div>
    </div>
  );
}
