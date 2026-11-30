import React from 'react';
import {
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  Clock,
  Heart,
  ArrowUp,
  FileText,
  Lock
} from 'lucide-react';

export default function Footer({ onOpenAdmin }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const partnerCompanies = [
    'Anadolu Sigorta',
    'Allianz Sigorta',
    'Axa Sigorta',
    'AkSigorta',
    'Türkiye Sigorta',
    'Sompo Sigorta',
    'HDI Sigorta',
    'Ray Sigorta',
    'Doğa Sigorta',
    'Neova Sigorta',
    'Quick Sigorta',
    'Koru Sigorta',
  ];

  return (
    <footer id="iletisim" className="bg-surface-white border-t border-border-subtle pt-14 pb-10 text-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top: Partner Brands Soft Strip */}
        <div className="pb-12 border-b border-border-subtle/80 text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-dark-muted/80">
            25+ Anlaşmalı ve Yetkili Sigorta Şirketi İle En Uygun Teklif
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-4xl mx-auto">
            {partnerCompanies.map((name, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-xl bg-surface-soft/80 border border-border-subtle text-xs font-semibold text-dark/75 hover:text-brand-primary transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* Middle: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-12">
          {/* Col 1 & 2: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <a href="#" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-primary-light flex items-center justify-center border border-brand-primary/20 text-brand-primary">
                <ShieldCheck className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-dark flex items-center">
                  Ütopya
                  <span className="text-brand-accent ml-0.5">.</span>
                  <span className="text-base font-sans font-normal text-dark-muted ml-1.5 opacity-80">
                    Sigorta
                  </span>
                </span>
                <span className="text-[10px] tracking-wider uppercase font-semibold text-brand-primary">
                  Acente & Danışmanlık Hizmetleri
                </span>
              </div>
            </a>

            <p className="text-sm text-dark-muted leading-relaxed max-w-sm">
              Ailenizin, evinizin, sağlığınızın ve emeğinizin güvencesi için karmaşık terimler yerine şeffaf ve samimi çözümler üretiyoruz. 16 yıldır daima yanınızdayız.
            </p>

            <div className="pt-2 space-y-1 text-xs text-dark-muted/90 bg-cream p-3 rounded-xl border border-border-subtle max-w-sm">
              <p className="font-semibold text-dark flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-brand-primary" />
                Resmi Yetki Bilgileri
              </p>
              <p>T.C. Hazine ve Maliye Bakanlığı SEDDK Levha No: G08512-4412</p>
              <p>TOBB Sigorta Acenteleri İcra Komitesi (SAİK) Kayıtlı</p>
            </div>
          </div>

          {/* Col 3: Quick Products */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif font-bold text-dark text-base">Hızlı Ürünler</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-dark-muted">
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Genişletilmiş Kasko
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Zorunlu Trafik Sigortası
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Limitsiz İMM Sigortası
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Tamamlayıcı Sağlık (TSS)
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Özel Sağlık Sigortası (ÖSS)
                </a>
              </li>
              <li>
                <a href="#urunler" className="hover:text-brand-primary transition-colors">
                  Konut & DASK Poliçesi
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Corporate & Info */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif font-bold text-dark text-base">Kurumsal</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-dark-muted">
              <li>
                <a href="#neden-utopya" className="hover:text-brand-primary transition-colors">
                  Neden Ütopya Sigorta?
                </a>
              </li>
              <li>
                <a href="#sss" className="hover:text-brand-primary transition-colors">
                  Sıkça Sorulan Sorular
                </a>
              </li>
              <li>
                <a href="#teklif-al" className="hover:text-brand-primary transition-colors">
                  Hızlı Teklif Karşılaştırma
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">
                  Hasar Süreç Rehberi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">
                  KVKK Aydınlatma Metni
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-primary transition-colors">
                  Çerez ve Gizlilik Politikası
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact & Hours */}
          <div className="space-y-3 text-left">
            <h4 className="font-serif font-bold text-dark text-base">İletişim & Ulaşım</h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-dark-muted">
              <a
                href="tel:08503088899"
                className="flex items-center gap-2.5 hover:text-brand-primary transition-colors font-semibold text-dark"
              >
                <div className="w-8 h-8 rounded-lg bg-surface-soft border border-border-subtle flex items-center justify-center text-brand-primary shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <span>0850 308 88 99</span>
              </a>

              <a
                href="mailto:bilgi@utopyasigorta.com"
                className="flex items-center gap-2.5 hover:text-brand-primary transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-surface-soft border border-border-subtle flex items-center justify-center text-brand-primary shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <span>bilgi@utopyasigorta.com</span>
              </a>

              <div className="flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-surface-soft border border-border-subtle flex items-center justify-center text-brand-primary shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <span>Bağdat Cad. No: 142/4 Kadıköy, İstanbul</span>
              </div>

              <div className="pt-2 border-t border-border-subtle flex items-start gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-brand-primary-light flex items-center justify-center text-brand-primary shrink-0 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <p className="font-semibold text-dark">Hafta İçi: 09:00 - 18:30</p>
                  <p>Cumartesi: 09:30 - 14:00</p>
                  <p className="text-brand-accent font-semibold pt-0.5">7/24 Hasar Hattı Aktif</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-dark-muted">
          <p>© {new Date().getFullYear()} Ütopya Sigorta Aracılık Hizmetleri Ltd. Şti. Tüm hakları saklıdır.</p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="flex items-center gap-1">
              Güven ve samimiyetle tasarlandı{' '}
              <Heart className="w-3.5 h-3.5 text-brand-accent fill-brand-accent inline" />
            </span>

            {/* Admin Panel Entry Link */}
            <button
              type="button"
              onClick={onOpenAdmin}
              className="flex items-center gap-1.5 text-dark-muted hover:text-brand-primary transition-colors cursor-pointer"
            >
              <Lock className="w-3 h-3 text-brand-primary" />
              <span>Yönetici Paneli</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-dark hover:text-brand-primary transition-colors cursor-pointer"
            >
              <span>Yukarı Çık</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
