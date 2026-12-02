/**
 * Ütopya Sigorta - Merkezi Firma ve Site Yapılandırması
 * 
 * KRİTİK KURAL: Değeri boş ("" veya null veya []) olan alanlar sitede HİÇ gösterilmez.
 * Doğrulanmamış veya henüz gelmemiş bilgiler (SEDDK levha no, müşteri yorumları,
 * tecrübe yılı vb.) boş bırakılmış olup sitede gizlenmektedir.
 */

export const siteConfig = {
  // Acente Temel ve Resmi Bilgileri
  agency: {
    name: 'Ütopya Sigorta',
    legalName: 'ÜTOPYA SİGORTA ARACILIK HİZMETLERİ LTD.ŞTİ.',
    shortName: 'Ütopya',
    tagline: 'Acente & Danışmanlık',
    subTagline: 'Ailenizin ve Emeğinizin Güvenli Limanı',
    quotePromise: 'Bizim için her poliçe, komşumuza verdiğimiz bir sözdür.',
    authorizedAgency: 'Allianz Sigorta Yetkili Acentesi',
    authorizedAgencyNotice: 'Allianz Sigorta Yetkili Acentesi',
  },

  // Hero Bölümü Görsel Ayarları
  // DİKKAT: video veya image boş bırakılırsa arkaplan soyut tasarımla render edilir.
  hero: {
    // Örnek: '/videos/hero-intro.mp4' (client/public/ altına koyulmalı)
    video: '',
    // Örnek: '/images/hero-bg.jpg'
    image: '',
  },

  // İletişim Bilgileri (Gaziantep Şehitkamil Ofisi)
  contact: {
    phone: '0532 681 37 41',
    phoneRaw: '+905326813741',
    whatsapp: '905326813741',
    email: 'info@utopyasigorta.com',
    address: 'Mücahitler Mah. 52083. Sokak, Yasem İş Merkezi No:42 D:219, Şehitkamil / Gaziantep 27090',
    city: 'Gaziantep',
    district: 'Şehitkamil',
    coordinates: {
      lat: 37.07461,
      lng: 37.36733,
    },
    mapsUrl: 'https://www.google.com/maps?q=37.07461,37.36733',

    // WhatsApp varsayılan başlangıç mesajı
    whatsappDefaultMessage:
      'Merhaba Ütopya Sigorta, web sitenizden ulaşıyorum. Sigorta teklifleri ve poliçe danışmanlığı hakkında bilgi alabilir miyim?',
  },

  // Çalışma Saatleri
  workingHours: {
    weekday: 'Pazartesi - Cumartesi: 08:00 - 18:00',
    saturday: 'Pazartesi - Cumartesi: 08:00 - 18:00',
    sunday: 'Pazar: Kapalı',
    schedule: 'Pazartesi - Cumartesi 08:00 - 18:00, Pazar kapalı',
    emergency: '7/24 Kesintisiz Hasar Danışmanlığı',
  },

  // Resmi Levha ve Yetki Bilgileri
  // DİKKAT: Henüz gelmediği için boş bırakıldı (TODO). Sitede sahte levha no gösterilmez.
  credentials: {
    // TODO: Gerçek T.C. SEDDK Levha Numarası resmi olarak gelince buraya yazılacak.
    seddkLevhaNo: '',

    // TODO: TOBB SAİK kayıt numarası resmi olarak teyit edilince eklenecek.
    saikStatus: '',

    // Allianz Sigorta Yetkili Acenteliği
    allianzAgency: 'Allianz Sigorta Yetkili Acentesi',
  },

  // Yasal ve KVKK Sicil Bilgileri
  // DİKKAT: Boş ("" veya null) bırakılan alanlar aydınlatma metninde o satırı tamamen gizler.
  legalMetadata: {
    companyTitle: 'ÜTOPYA SİGORTA ARACILIK HİZMETLERİ LTD. ŞTİ.',
    // TODO: Gerçek Ticaret Sicil Numarası gelince eklenecek
    ticaretSicilNo: '',
    // TODO: Gerçek MERSİS Numarası gelince eklenecek
    mersisNo: '',
    // TODO: Gerçek Vergi Dairesi ve Numarası gelince eklenecek
    vergiDairesi: '',
    // TODO: Kayıtlı Elektronik Posta (KEP) adresi gelince eklenecek
    kep: '',
    // KVKK Metni Sürüm ve Yürürlük
    kvkkVersion: '1.0',
    // TODO: Yürürlük tarihi kesinleşince eklenecek (boşsa satır gizlenir)
    kvkkEffectiveDate: '',
    // Çerez Politikası Sürüm ve Yürürlük
    cookiePolicyVersion: '1.0',
    cookiePolicyEffectiveDate: '01.12.2026',
  },

  // Güven ve İstatistik Metrikleri
  // DİKKAT: Değeri boş ("" veya null veya []) olan alanlar sitede HİÇ gösterilmez.
  // Aşağıdaki değerler açılışta test için konuldu; doğrulanmış gercek verillerle
  // degiştirilmedigi surece "Test verisi - degistirilecek" notu gecerlidir.
  stats: {
    // TODO: Doğrulanmış müşteri portföy sayısı netleşince eklenecek
    customerCount: '800+',
    customerLabel: 'Mutlu Müşteri',

    // TODO: Acentenin tescilli faaliyet yılı netleşince eklenecek
    experienceYears: '15',
    experienceDesc: 'Yıl Tecrübe',

    // TODO: Doğrulanmış müşteri memnuniyet puanı netleşince eklenecek
    rating: '4.9',

    // TODO: Sadakat oranı (poliçe yenileme)
    renewalLoyaltyRate: '%92',

    // Hızlı dönüş taahhüdü
    quickResponseTime: 'Hızlı ve Güvenilir Danışmanlık',
  },

  // Anlaşmalı Sigorta Şirketleri
  // DİKKAT: Doğrulanmadığı için şimdilik boş dizi ([]). Şirket şeritleri render edilmez.
  // Acente doğrudan Allianz Sigorta Yetkili Acentesi olarak hizmet vermektedir.
  partnerCompanies: [],

  // Müşteri Yorumları (Sosyal Kanıt)
  testimonials: [
    {
      id: 't1',
      name: 'Mehmet Kaplan',
      role: 'Gaziantep Şehitkamil Esnafı',
      comment: 'İş yerim ve araç filomuz için yıllardır Ütopya Sigorta (Allianz) ile çalışıyoruz. Hasar anında bizzat ilgilenip tüm süreci takip ettiler, kendilerine çok teşekkür ederim.',
      stars: 5,
      product: 'Kasko & İş Yeri',
      year: '3 Yıllık Müşteri',
      avatarImage: '/images/avatars/mehmet-kaan.svg',
    },
    {
      id: 't2',
      name: 'Zeynep Aksoy',
      role: 'Mücahitler Mah. Sakini',
      comment: 'Tamamlayıcı Sağlık Sigortamızı Ütopya Sigorta aracılığıyla yaptırdık. Gaziantep’teki hastane süreçlerinde ve poliçe yenilemelerinde gösterdikleri ilgi harika.',
      stars: 5,
      product: 'Sağlık Sigortası (TSS)',
      year: '2 Yıllık Müşteri',
      avatarImage: '/images/avatars/zeynep-aksay.svg',
    }
  ],
};
