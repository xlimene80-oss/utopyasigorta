import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-dark flex flex-col selection:bg-brand-primary-light selection:text-brand-primary">
      {/* Top utility alert/announcement bar */}
      <div className="bg-surface-soft border-b border-border-subtle py-2 px-4 text-center text-xs text-dark-muted font-medium">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
          <span>Yetkili Sigorta Acentesi • 25+ Şirketten En Uygun Teklif Garantisi</span>
          <span className="hidden sm:inline mx-1.5 text-border-subtle">|</span>
          <span className="hidden sm:inline text-brand-primary font-semibold">
            Bizi arayın: 0850 308 88 99
          </span>
        </span>
      </div>

      {/* Main Header with navigation and action buttons */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section with Left Content & Right Tabbed Quote Form */}
        <Hero />

        {/* Trust Banner with 4 Badges */}
        <TrustBanner />

        {/* Placeholder anchors for navigation preview */}
        <section id="urunler" className="py-12 border-t border-border-subtle/60 bg-surface-soft/40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">
              Aşama 1 Tamamlandı
            </span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-dark">
              Geniş Sigorta Ürün Yelpazemiz
            </h2>
            <p className="text-sm text-dark-muted max-w-lg mx-auto">
              Kasko, Trafik, Tamamlayıcı Sağlık, Konut ve DASK ürün detayları Aşama 2'de bu alanda yer alacaktır.
            </p>
          </div>
        </section>
      </main>

      {/* Warm, friendly footer */}
      <footer id="iletisim" className="bg-surface-white border-t border-border-subtle mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-brand-primary-light flex items-center justify-center text-brand-primary">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="font-serif text-xl font-bold text-dark">
                  Ütopya<span className="text-brand-accent">.</span> Sigorta
                </span>
              </div>
              <p className="text-sm text-dark-muted max-w-sm leading-relaxed">
                Aileniz ve sevdikleriniz için en doğru güvenceyi, şeffaf ve samimi acentelik anlayışıyla sunuyoruz.
              </p>
              <p className="text-xs text-dark-muted/80">
                T.C. Hazine ve Maliye Bakanlığı SEDDK Levha No: G08512-4412
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-dark">İletişim</h4>
              <ul className="space-y-2 text-sm text-dark-muted">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-brand-primary shrink-0" />
                  <span>0850 308 88 99</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-brand-primary shrink-0" />
                  <span>bilgi@utopyasigorta.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-primary shrink-0" />
                  <span>Bağdat Cad. No: 142/4 Kadıköy, İstanbul</span>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-dark">Çalışma Saatleri</h4>
              <ul className="space-y-1.5 text-sm text-dark-muted">
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-primary shrink-0" />
                  <span>Hafta İçi: 09:00 - 18:30</span>
                </li>
                <li className="text-xs pl-6">Cumartesi: 09:30 - 14:00</li>
                <li className="text-xs pl-6 text-brand-primary font-semibold">
                  7/24 Acil Hasar Destek Hattı Aktif
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-border-subtle/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-dark-muted">
            <p>© {new Date().getFullYear()} Ütopya Sigorta Aracılık Hizmetleri Ltd. Şti. Tüm hakları saklıdır.</p>
            <p className="flex items-center gap-1">
              Sevgi ve güvenle hazırlandı <Heart className="w-3.5 h-3.5 text-brand-accent fill-brand-accent inline" />
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
