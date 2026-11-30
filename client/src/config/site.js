/**
 * Ütopya Sigorta - Merkezi Firma ve Site Yapılandırması
 * 
 * KRİTİK KURAL: Değeri boş ("" veya null veya []) olan alanlar sitede HİÇ gösterilmez.
 * Aşağıdaki placeholder değerler gerçek acente bilgileri geldikçe güncellenmelidir.
 */

export const siteConfig = {
  // Acente Temel Bilgileri
  agency: {
    name: 'Ütopya Sigorta',
    shortName: 'Ütopya',
    tagline: 'Acente & Danışmanlık',
    subTagline: 'Ailenizin ve Emeğinizin Güvenli Limanı',
    quotePromise: 'Bizim için her poliçe, komşumuza verdiğimiz bir sözdür.',
  },

  // İletişim Bilgileri
  contact: {
    // TODO: Gerçek acente müşteri hattı ile güncellenecek
    phone: '0850 308 88 99',
    phoneRaw: '08503088899',

    // TODO: Gerçek acente WhatsApp iletişim numarası ile güncellenecek (ülke kodu dahil, boşluksuz)
    whatsapp: '908503088899',

    // TODO: Gerçek acente resmi e-posta adresi ile güncellenecek
    email: 'bilgi@utopyasigorta.com',

    // TODO: Gerçek acente fiziki ofis adresi ile güncellenecek
    address: 'Bağdat Cad. No: 142/4 Kadıköy, İstanbul',

    // WhatsApp varsayılan başlangıç mesajı
    whatsappDefaultMessage:
      'Merhaba Ütopya Sigorta, web sitenizden ulaşıyorum. Sigorta teklifleri ve poliçe danışmanlığı hakkında bilgi alabilir miyim?',
  },

  // Çalışma Saatleri
  workingHours: {
    // TODO: Gerçek çalışma gün ve saatleri ile güncellenecek
    weekday: 'Hafta İçi: 09:00 - 18:30',
    saturday: 'Cumartesi: 09:30 - 14:00',
    emergency: '7/24 Kesintisiz Hasar Hattı Aktif',
  },

  // Resmi Levha ve Yetki Bilgileri
  // DİKKAT: Boş bırakılırsa ("") sitede levha no kutuları ve etiketleri otomatik olarak gizlenir.
  credentials: {
    // TODO: Gerçek T.C. SEDDK Levha Numarası ile güncellenecek. Örn: 'G08512-4412'
    seddkLevhaNo: 'G08512-4412',

    // TODO: TOBB SAİK kayıt durumu metni
    saikStatus: 'TOBB Sigorta Acenteleri İcra Komitesi (SAİK) Kayıtlı',
  },

  // Güven ve İstatistik Metrikleri
  // DİKKAT: Boş bırakılan metrikler sitedeki rozetlerde gösterilmez.
  stats: {
    // TODO: Gerçek acente müşteri portföy sayısı ile güncellenecek
    customerCount: '14.500+',
    customerLabel: 'Mutlu Müşteri & Aile',

    // TODO: Gerçek acente faaliyet yılı ile güncellenecek
    experienceYears: '16 Yıllık Tecrübe',
    experienceDesc: '2008 yılından bu yana kesintisiz hizmet',

    // TODO: Gerçek müşteri memnuniyet puanı ile güncellenecek (Boşsa puan çubuğu gizlenir)
    rating: '4.9 / 5.0',

    // TODO: Gerçek yenileme sadakat oranı
    renewalLoyaltyRate: '%98',

    // TODO: Ortalama teklif dönüş süresi taahhüdü
    quickResponseTime: '5 Dakikada Hızlı Dönüş',
  },

  // Anlaşmalı Sigorta Şirketleri
  // DİKKAT: Dizi boş bırakılırsa ([]) veya boş string verilirse iş ortağı şeridi render edilmez.
  partnerCompanies: [
    // TODO: Acentenin yetkili olduğu gerçek sigorta şirketleri listesi ile güncellenecek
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
  ],

  // Müşteri Yorumları (Sosyal Kanıt)
  // DİKKAT: Dizi boş bırakılırsa ([]) yorumlar bölümü sitede hiç gösterilmez.
  testimonials: [
    // TODO: Gerçek müşteri izinli referansları ile güncellenecek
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
  ],
};
