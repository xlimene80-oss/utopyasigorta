import React from 'react';
import { Cookie, ArrowLeft, Printer, ShieldCheck, Sliders, CheckCircle2 } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function CookiePolicyPage({ onBackToSite, onOpenPreferences }) {
  const meta = siteConfig.legalMetadata || {};

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-cream text-dark py-8 px-4 sm:px-6 lg:px-8 selection:bg-brand-primary-light selection:text-brand-primary">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Navigation / Top Bar */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-border-subtle">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-white border border-border-subtle text-xs sm:text-sm font-semibold text-dark hover:text-brand-primary hover:border-brand-primary/40 shadow-warm-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-brand-primary" />
            <span>Ana Sayfaya Dön</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-white border border-border-subtle text-xs sm:text-sm font-semibold text-dark-muted hover:text-brand-primary shadow-warm-xs transition-colors cursor-pointer"
              title="Yazdır veya PDF Kaydet"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Yazdır</span>
            </button>
          </div>
        </div>

        {/* Main Document Card */}
        <article className="bg-surface-white rounded-3xl border border-border-subtle shadow-warm-md p-6 sm:p-10 md:p-12 space-y-8">
          {/* Header */}
          <header className="border-b border-border-subtle pb-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary-light text-brand-primary text-xs font-semibold border border-brand-primary/20">
              <Cookie className="w-4 h-4" />
              <span>Şeffaf ve Güvenilir Çerez Politikası</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight leading-tight">
              {meta.companyTitle || 'ÜTOPYA SİGORTA ARACILIK HİZMETLERİ LTD. ŞTİ.'}
            </h1>

            <h2 className="font-serif text-lg sm:text-xl font-bold text-brand-primary">
              ÇEREZ (COOKIE) AYDINLATMA VE YÖNETİM POLİTİKASI
            </h2>

            <p className="text-xs sm:text-sm text-dark-muted font-medium pt-1">
              Bu politika, web sitemizi ziyaretlerinizde kullanılan çerez ve tarayıcı depolama teknolojilerine ilişkin şeffaf bilgilendirme amacıyla hazırlanmıştır.
            </p>
          </header>

          {/* Body */}
          <div className="space-y-8 text-xs sm:text-sm text-dark-muted leading-relaxed font-normal">
            {/* 1. Çerez Nedir? */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                Çerez (Cookie) ve Yerel Depolama Nedir?
              </h3>
              <p>
                Çerezler, bir web sitesini ziyaret ettiğinizde tarayıcınız aracılığıyla cihazınıza kaydedilen küçük metin dosyalarıdır. Çerezlerin yanı sıra günümüz web teknolojilerinde tarayıcının Yerel Depolama (LocalStorage) ve Servis Çalışanı Önbelleği (Service Worker Cache) gibi yerel mekanizmaları da sitenin düzgün, hızlı ve güvenli çalışmasını sağlamak amacıyla kullanılmaktadır.
              </p>
            </section>

            {/* 2. Sitemizde Kullanılan Gerçek Teknolojiler */}
            <section className="space-y-4">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                Sitemizde Kullanılan Gerçek Çerez ve Depolama Listesi
              </h3>

              <div className="p-3.5 rounded-2xl bg-cream border border-border-subtle text-dark text-xs sm:text-sm">
                <strong>Önemli Güvencemiz:</strong> Web sitemizde hiçbir üçüncü taraf reklam ağı (Google Ads, Meta Pixel vb.), çapraz site takipçisi veya üçüncü taraf analitik çerez <strong>bulunmamaktadır</strong>. Yazı tipleri dahil tüm kaynaklar kendi sunucumuzdan servis edilir; üçüncü taraf sunuculara gizli veri aktarımı yapılmaz.
              </div>

              {/* Real Storage Audit Table */}
              <div className="overflow-x-auto border border-border-subtle rounded-2xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-surface-soft border-b border-border-subtle text-dark font-semibold">
                      <th className="p-3">Tanımlayıcı Adı</th>
                      <th className="p-3">Tür / Kategori</th>
                      <th className="p-3">Saklama Yeri & Süresi</th>
                      <th className="p-3">Kullanım Amacı</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle/70 bg-surface-white text-dark/80">
                    <tr>
                      <td className="p-3 font-mono font-semibold text-brand-primary">utopya_cookie_preferences</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Zorunlu / Tercih
                        </span>
                      </td>
                      <td className="p-3">Tarayıcı LocalStorage (12 Ay)</td>
                      <td className="p-3">
                        Kullanıcının çerez tercihleri ve onay zaman damgasını saklayarak her sayfada tekrar sormayı önler.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-semibold text-brand-primary">utopya_admin_token</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full bg-stone-100 text-stone-800 text-[10px] font-bold">
                          Zorunlu / Güvenlik
                        </span>
                      </td>
                      <td className="p-3">Tarayıcı LocalStorage (24 Saat)</td>
                      <td className="p-3">
                        Yalnızca yönetici paneline şifreyle giriş yapan yetkili acente kullanıcısının oturum güvenliğini sağlar. Normal ziyaretçiler için kullanılmaz.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 font-mono font-semibold text-brand-primary">utopya-cache-v*</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold">
                          Zorunlu / Performans
                        </span>
                      </td>
                      <td className="p-3">Service Worker Cache (Sürüm Güncellenene Kadar)</td>
                      <td className="p-3">
                        PWA (ilerici web uygulaması) kabuğunu (HTML, CSS, JS, logo) çevrimdışı ve hızlı açılış için cihazda önbelleğe alır. Kişisel veri içermez.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* 3. Çerez Kategorileri */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                Çerez Kategorileri ve Sitemizdeki Durumu
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-2xl bg-surface-soft/60 border border-border-subtle/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif font-bold text-dark text-sm">Zorunlu Çerezler</h4>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Aktif (Kapatılamaz)
                    </span>
                  </div>
                  <p className="text-xs text-dark-muted">
                    Sitenin temel işleyişi, form güvenliği, PWA kurulumu ve çerez tercihlerinizin hatırlanması için teknik olarak zorunludur.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-surface-soft/60 border border-border-subtle/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif font-bold text-dark text-sm">İşlevsel Çerezler</h4>
                    <span className="text-[10px] font-bold text-stone-600 bg-stone-200 px-2 py-0.5 rounded-full">
                      Kullanılmıyor
                    </span>
                  </div>
                  <p className="text-xs text-dark-muted">
                    Dil tercihi, bölge ayarı gibi kişiselleştirilmiş ayarları saklayan çerezlerdir. Sitemizde bu türde harici çerez bulunmamaktadır.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-surface-soft/60 border border-border-subtle/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif font-bold text-dark text-sm">Performans & Analitik</h4>
                    <span className="text-[10px] font-bold text-stone-600 bg-stone-200 px-2 py-0.5 rounded-full">
                      Kullanılmıyor
                    </span>
                  </div>
                  <p className="text-xs text-dark-muted">
                    Ziyaretçi trafiğini ve sayfa etkileşimlerini ölçen araçlardır. Sitemizde ziyaretçi takip çerezi veya analitik yazılımı bulunmamaktadır.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-surface-soft/60 border border-border-subtle/80 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif font-bold text-dark text-sm">Pazarlama & Reklam</h4>
                    <span className="text-[10px] font-bold text-stone-600 bg-stone-200 px-2 py-0.5 rounded-full">
                      Kullanılmıyor
                    </span>
                  </div>
                  <p className="text-xs text-dark-muted">
                    Kullanıcı ilgi alanlarına göre hedefli reklam sunan pikseller ve çerezlerdir. Sitemizde hiçbir reklam takipçisi çalıştırılmaz.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. Çerezleri Nasıl Yönetebilirsiniz? */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  4
                </span>
                Çerezleri Nasıl Yönetebilir veya Silebilirsiniz?
              </h3>

              <p>
                Çerez tercihlerinizi dilediğiniz zaman web sitemiz üzerindeki kontrol paneli üzerinden veya kullandığınız internet tarayıcısının ayarlarından değiştirebilirsiniz:
              </p>

              {/* Preferences Modal Callout */}
              <div className="p-4 rounded-2xl bg-brand-primary-light/70 border border-brand-primary/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h5 className="font-serif font-bold text-dark text-sm">
                    Sitemizdeki Tercihlerinizi Güncelleyin
                  </h5>
                  <p className="text-xs text-dark-muted mt-0.5">
                    Açık rıza ve saklama tercihlerinizi anında yeniden düzenleyebilirsiniz.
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

              <div className="space-y-2 pt-2">
                <h5 className="font-bold text-dark text-xs sm:text-sm">
                  Tarayıcınız Üzerinden Çerez Yönetimi:
                </h5>
                <ul className="list-disc list-inside space-y-1 text-xs">
                  <li><strong>Google Chrome:</strong> Ayarlar &gt; Gizlilik ve Güvenlik &gt; Çerezler ve Diğer Site Verileri.</li>
                  <li><strong>Safari (iOS / macOS):</strong> Tercihler &gt; Gizlilik &gt; Tüm Çerezleri Engelle veya Yönet.</li>
                  <li><strong>Mozilla Firefox:</strong> Seçenekler &gt; Gizlilik ve Güvenlik &gt; Çerezler ve Site Verileri.</li>
                  <li><strong>Microsoft Edge:</strong> Ayarlar &gt; Site İzinleri &gt; Çerezler ve Depolanan Veriler.</li>
                </ul>
              </div>
            </section>
          </div>

          {/* Footer Metadata */}
          <footer className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3 text-xs text-dark-muted font-medium">
            <span>Sürüm: {meta.cookiePolicyVersion || '1.0'}</span>
            <span>Yürürlük tarihi: {meta.cookiePolicyEffectiveDate || '01.12.2026'}</span>
          </footer>
        </article>

        {/* Bottom Back Button */}
        <div className="text-center pt-2">
          <Button
            variant="subtle"
            size="md"
            icon={ArrowLeft}
            onClick={onBackToSite}
          >
            Ana Sayfaya Dön
          </Button>
        </div>
      </div>
    </div>
  );
}
