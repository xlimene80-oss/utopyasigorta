import React from 'react';
import { Star, Quote, CheckCircle, Heart, Sparkles } from 'lucide-react';
import Card from './ui/Card';

export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: 'Selim Taşkın',
      role: 'Kadıköy Esnafı (Kafe İşletmecisi)',
      product: 'İşyeri Paketi & Kasko',
      stars: 5,
      comment:
        'Geçen kış üst katımızdaki su tesisatı patladığında telaşla Ütopya Sigorta’yı aradım. "Selim Bey siz sakin olun, fotoğrafları WhatsApp’tan yollayın, ekspere biz ulaşıyoruz" dediler. 4 gün içinde tüm hasar tazminatımız hesabımıza yattı. İnternet butonundan alsaydım muhatap bulamazdım.',
      year: '3 yıldır müşterimiz',
    },
    {
      id: 2,
      name: 'Merve & Burak Demir',
      role: 'İki Çocuklu Aile',
      product: 'Tamamlayıcı Sağlık (TSS)',
      stars: 5,
      comment:
        'İki küçük çocuğumuz için tamamlayıcı sağlık araştırıyorduk. Her şirket farklı şeyler söylüyordu. Ütopya temsilcimiz oturdu; hangi hastanede geçerli, hangi tahliller limitsiz, bekleme süreleri var mı tek tek anlattı. Gerçekten ailemizin acentesi gibi hissettiriyorlar.',
      year: '2 yıldır müşterimiz',
    },
    {
      id: 3,
      name: 'Hakan Karaca',
      role: 'Yazılım Danışmanı',
      product: 'Genişletilmiş Kasko & Limitsiz İMM',
      stars: 5,
      comment:
        'Trafikte çok pahalı bir araçla maddi hasarlı bir sürtüşme yaşadım. O gün acentemin beni uyararak poliçeme eklettiği "Limitsiz İMM" klozunun hayat kurtardığını gördüm. Beni yüzbinlerce liralık bir tazminat yükünden korudular. Asla başka yerden sigorta yaptırmam.',
      year: '5 yıldır müşterimiz',
    },
    {
      id: 4,
      name: 'Ayten Öğretmen',
      role: 'Emekli Lise Öğretmeni',
      product: 'Konut & DASK',
      stars: 5,
      comment:
        'Her yıl poliçemin bitişine 10 gün kala beni telefonla arayıp hatırlatırlar. Hiçbir zaman en pahalısını satmaya çalışmadılar; 3 farklı şirketin fiyatını önüme koyup artısını eksisini söylerler. Ne zaman arasam aynı güler yüzlü sesle karşılanmak paha biçilemez.',
      year: '7 yıldır müşterimiz',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-surface-soft/60 border-t border-border-subtle/80 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-border-subtle text-xs font-semibold text-brand-primary shadow-warm-sm">
            <Heart className="w-3.5 h-3.5 text-brand-accent fill-brand-accent" />
            <span>Gerçek Müşteri Deneyimleri</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
            Komşularımızın ve Ailelerimizin Sözleri
          </h2>
          <p className="text-sm sm:text-base text-dark-muted leading-relaxed">
            Bizim en büyük referansımız, hasar anında yalnız bırakmadığımız ve yıllardır güvenle çalıştığımız 14.500+ poliçe sahibimizdir.
          </p>
        </div>

        {/* Testimonials 4 Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.map((item) => (
            <Card
              key={item.id}
              variant="white"
              padding="lg"
              className="flex flex-col justify-between border border-border-subtle hover:border-brand-primary/20 shadow-warm-sm transition-all duration-300 relative"
            >
              <div className="space-y-4">
                {/* Stars and Product Tag */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-500" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-brand-primary bg-brand-primary-light px-2.5 py-1 rounded-full">
                    {item.product}
                  </span>
                </div>

                {/* Comment */}
                <p className="text-sm text-dark/90 leading-relaxed italic">
                  "{item.comment}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-5 mt-5 border-t border-border-subtle flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface-soft border border-border-subtle flex items-center justify-center font-serif font-bold text-dark text-sm">
                    {item.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif font-bold text-dark text-sm leading-tight flex items-center gap-1.5">
                      <span>{item.name}</span>
                      <CheckCircle className="w-3.5 h-3.5 text-brand-primary inline" />
                    </h4>
                    <p className="text-xs text-dark-muted">{item.role}</p>
                  </div>
                </div>

                <span className="text-[11px] font-medium text-dark-muted bg-surface-soft px-2 py-0.5 rounded-md">
                  {item.year}
                </span>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Stat Bar under reviews */}
        <div className="mt-12 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-4 sm:gap-8 py-3.5 px-6 rounded-2xl bg-surface-white border border-border-subtle text-xs sm:text-sm text-dark font-medium shadow-warm-sm">
            <span className="flex items-center gap-2">
              <span className="font-bold text-brand-primary text-base">4.9 / 5.0</span>
              <span className="text-dark-muted">Google & Müşteri Memnuniyeti</span>
            </span>
            <span className="hidden sm:inline text-border-subtle">|</span>
            <span className="text-dark-muted">
              %98 Poliçe Yenileme Sadakati
            </span>
            <span className="hidden sm:inline text-border-subtle">|</span>
            <span className="text-brand-accent font-semibold">
              Sıfır Mağduriyet Prensibi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
