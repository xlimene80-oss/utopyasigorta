import React from 'react';
import {
  UserCheck,
  Scale,
  HeartHandshake,
  FileCheck2,
  PhoneCall,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import Card from './ui/Card';
import { siteConfig } from '../config/site';

export default function WhyUtopyaSection() {
  const phoneRaw = siteConfig.contact?.phoneRaw || '+905326813741';

  const pillars = [
    {
      icon: UserCheck,
      title: 'Karşınızda Daima Gerçek Bir İnsan',
      subtitle: 'Sesli yanıt labirenti yok',
      description:
        'Numaranızı tuşlayıp dakikalarca beklemezsiniz. Sizi tanıyan, dosyanızı bilen daimi sigorta danışmanınıza doğrudan ulaşırsınız.',
      tag: 'Kişisel İletişim',
      accentColor: 'text-brand-primary bg-brand-primary-light border-brand-primary/20',
    },
    {
      icon: Scale,
      title: 'İhtiyacınıza Özel Doğru Teminat',
      subtitle: 'Gereksiz prim ve eksik kloz yok',
      description:
        'Ezbere paketler yerine sadece ihtiyacınız olan teminatları belirleriz. En avantajlı primle en geniş koruma kalkanını oluştururuz.',
      tag: 'Uzman Danışmanlık',
      accentColor: 'text-brand-primary bg-brand-primary-light border-brand-primary/20',
    },
    {
      icon: HeartHandshake,
      title: 'Hasar Anında Birebir Yanınızdayız',
      subtitle: 'Evrak stresi yaşamazsınız',
      description:
        'Gerçek sigortacılık hasar anında belli olur. Kaza tutanağından eksper raporuna, ikame araçtan ödemeye kadar tüm süreci biz takip ederiz.',
      tag: '7/24 Hasar Desteği',
      accentColor: 'text-brand-primary bg-brand-primary-light border-brand-primary/20',
    },
    {
      icon: FileCheck2,
      title: 'Sürprizsiz, Şeffaf ve Açık Poliçeler',
      subtitle: 'Küçük yazılar ve gizli klozlar yok',
      description:
        'Poliçenizin neleri ödeyip neleri ödemediğini açıkça anlatırız. İleride "bu teminat kapsam dışıymış" hayal kırıklığı yaşatmayız.',
      tag: 'Dürüst Rehberlik',
      accentColor: 'text-brand-primary bg-brand-primary-light border-brand-primary/20',
    },
  ];

  return (
    <section id="neden-utopya" className="py-16 md:py-24 bg-cream relative overflow-hidden">
      {/* Decorative soft backdrop elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-surface-soft/80 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 rounded-full bg-brand-primary-light/40 blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-border-subtle text-xs font-semibold text-brand-primary shadow-warm-sm">
              <Sparkles className="w-3.5 h-3.5 text-brand-primary" />
              <span>Acente Farkımız</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-dark tracking-tight leading-tight">
              Neden <span className="text-brand-primary">Ütopya Sigorta</span> Danışmanlığını Seçmelisiniz?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-dark-muted max-w-md leading-relaxed">
            Bizim için sigorta soğuk bir poliçe kağıdı değil; ailenizin, evinizin ve emeğinizin emanetidir. Bu yüzden robotlarla değil, samimiyetle çalışırız.
          </p>
        </div>

        {/* 4 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={idx}
                variant="white"
                padding="lg"
                className="group relative border border-border-subtle hover:border-brand-primary/30 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row items-start gap-5">
                  <div
                    className={`w-14 h-14 rounded-2xl ${pillar.accentColor} border flex items-center justify-center shrink-0 shadow-warm-sm group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7 stroke-[2]" />
                  </div>

                  <div className="space-y-2 text-left">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-dark-muted/80 bg-surface-soft px-2 py-0.5 rounded-md">
                        {pillar.tag}
                      </span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-dark group-hover:text-brand-primary transition-colors">
                      {pillar.title}
                    </h3>

                    <p className="text-xs font-semibold text-brand-primary">
                      {pillar.subtitle}
                    </p>

                    <p className="text-sm text-dark-muted leading-relaxed font-normal pt-1">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Warm Quote / Promise Strip */}
        <div className="mt-12 md:mt-16 bg-surface-soft rounded-3xl border border-border-subtle p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-warm-sm">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-2xl bg-surface-white border border-border-subtle flex items-center justify-center text-brand-primary shrink-0 shadow-warm-sm">
              <PhoneCall className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base font-bold text-dark">
                Aklınıza Takılan Bir Soru mu Var?
              </h4>
              <p className="text-xs sm:text-sm text-dark-muted">
                Poliçenizi yenilemeden önce temsilcimizle 5 dakikalık bir ön görüşme yapın, tasarruf edin.
              </p>
            </div>
          </div>

          <a
            href={`tel:${phoneRaw}`}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-brand-primary text-white font-semibold text-sm hover:bg-brand-primary-hover shadow-warm-sm transition-all duration-200 cursor-pointer"
          >
            <span>Danışmanımızla Görüşün</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
