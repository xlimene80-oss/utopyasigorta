import React from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  Navigation,
  MessageCircle,
  ShieldCheck,
  Building2
} from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function ContactSection() {
  const phone = siteConfig.contact?.phone || '0532 681 37 41';
  const phoneRaw = siteConfig.contact?.phoneRaw || '+905326813741';
  const email = siteConfig.contact?.email || 'info@utopyasigorta.com';
  const address = siteConfig.contact?.address;
  const mapsUrl = siteConfig.contact?.mapsUrl || 'https://www.google.com/maps?q=37.07461,37.36733';
  const whatsappNum = siteConfig.contact?.whatsapp || '905326813741';
  const whatsappDefaultMsg = encodeURIComponent(
    siteConfig.contact?.whatsappDefaultMessage || 'Merhaba Ütopya Sigorta, bilgi almak istiyorum.'
  );

  return (
    <section id="iletisim" className="py-16 md:py-24 bg-surface-soft/50 border-t border-border-subtle relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-white border border-border-subtle text-xs font-semibold text-brand-primary shadow-warm-sm">
            <Building2 className="w-3.5 h-3.5 text-brand-primary" />
            <span>İletişim & Ofisimiz</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-dark tracking-tight">
            Ofisimize Bekleriz ya da Bir Telefonla Ulaşın
          </h2>
          <p className="text-sm sm:text-base text-dark-muted leading-relaxed">
            {siteConfig.agency?.legalName || 'ÜTOPYA SİGORTA ARACILIK HİZMETLERİ LTD.ŞTİ.'} olarak{' '}
            {siteConfig.agency?.authorizedAgency || 'Allianz Sigorta Yetkili Acentesi'} güvencesiyle Gaziantep'te ve tüm Türkiye'de yanınızdayız.
          </p>
        </div>

        {/* 3 Core Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: Office Address & Directions */}
          <Card
            variant="white"
            padding="lg"
            className="flex flex-col justify-between border border-border-subtle hover:border-brand-primary/30 transition-all duration-300 shadow-warm-sm"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary-light border border-brand-primary/20 flex items-center justify-center text-brand-primary shadow-warm-xs">
                <MapPin className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-1.5 text-left">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-dark">
                  Ofis Adresimiz
                </h3>
                <p className="text-xs font-semibold text-brand-primary">
                  Gaziantep / Şehitkamil
                </p>
                <p className="text-xs sm:text-sm text-dark-muted leading-relaxed pt-1">
                  {address}
                </p>
              </div>
            </div>

            <div className="pt-6">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-soft hover:bg-brand-primary hover:text-white border border-border-subtle hover:border-brand-primary text-xs sm:text-sm font-semibold text-dark transition-all duration-200 shadow-warm-xs group"
              >
                <Navigation className="w-4 h-4 text-brand-primary group-hover:text-white transition-colors" />
                <span>Yol Tarifi Al</span>
              </a>
            </div>
          </Card>

          {/* Card 2: Working Hours */}
          <Card
            variant="white"
            padding="lg"
            className="flex flex-col justify-between border border-border-subtle hover:border-brand-primary/30 transition-all duration-300 shadow-warm-sm"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary-light border border-brand-primary/20 flex items-center justify-center text-brand-primary shadow-warm-xs">
                <Clock className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-2 text-left">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-dark">
                  Çalışma Saatlerimiz
                </h3>
                <p className="text-xs font-semibold text-brand-primary">
                  Haftalık Mesai Düzeni
                </p>

                <div className="space-y-2 pt-1 text-xs sm:text-sm">
                  <div className="flex items-center justify-between py-1.5 border-b border-border-subtle/60">
                    <span className="font-medium text-dark">Pazartesi - Cumartesi</span>
                    <span className="font-semibold text-brand-primary">08:00 - 18:00</span>
                  </div>
                  <div className="flex items-center justify-between py-1.5 border-b border-border-subtle/60">
                    <span className="font-medium text-dark">Pazar</span>
                    <span className="text-dark-muted font-medium">Kapalı</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <div className="p-3 rounded-xl bg-surface-soft border border-border-subtle/80 text-left text-xs text-dark-muted">
                <p className="font-semibold text-brand-primary flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  7/24 Hasar Danışmanlığı
                </p>
                <p className="text-[11px] text-dark-muted/80 mt-0.5">
                  Mevcut poliçe sahiplerimizin acil hasar bildirimleri kesintisiz takip edilir.
                </p>
              </div>
            </div>
          </Card>

          {/* Card 3: Direct Phone & Email & WhatsApp */}
          <Card
            variant="white"
            padding="lg"
            className="flex flex-col justify-between border border-border-subtle hover:border-brand-primary/30 transition-all duration-300 shadow-warm-sm"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-primary-light border border-brand-primary/20 flex items-center justify-center text-brand-primary shadow-warm-xs">
                <Phone className="w-6 h-6 stroke-[2]" />
              </div>
              <div className="space-y-2 text-left">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-dark">
                  Doğrudan İletişim
                </h3>
                <p className="text-xs font-semibold text-brand-primary">
                  Telefon, WhatsApp & E-posta
                </p>

                <div className="space-y-2.5 pt-1 text-xs sm:text-sm text-dark-muted">
                  <a
                    href={`tel:${phoneRaw}`}
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-surface-soft transition-colors font-semibold text-dark hover:text-brand-primary group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle flex items-center justify-center text-brand-primary group-hover:bg-brand-primary-light shrink-0">
                      <Phone className="w-3.5 h-3.5" />
                    </div>
                    <span>{phone}</span>
                  </a>

                  <a
                    href={`https://wa.me/${whatsappNum}?text=${whatsappDefaultMsg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-surface-soft transition-colors font-semibold text-dark hover:text-brand-primary group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-600 shrink-0">
                      <MessageCircle className="w-3.5 h-3.5" />
                    </div>
                    <span>WhatsApp: {phone}</span>
                  </a>

                  <a
                    href={`mailto:${email}`}
                    className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-surface-soft transition-colors font-medium text-dark-muted hover:text-brand-primary group"
                  >
                    <div className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle flex items-center justify-center text-brand-primary group-hover:bg-brand-primary-light shrink-0">
                      <Mail className="w-3.5 h-3.5" />
                    </div>
                    <span>{email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <div className="p-2.5 rounded-xl bg-brand-primary-light/60 border border-brand-primary/20 text-center">
                <span className="text-[11px] font-bold text-brand-primary uppercase tracking-wide">
                  {siteConfig.agency?.authorizedAgency || 'Allianz Sigorta Yetkili Acentesi'}
                </span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
