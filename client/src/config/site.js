/**
 * Volkan Özkanlı Sigorta Aracılık Hizmetleri
 * AgeSA Hayat ve Emeklilik Yetkili Acentesi — Merkezi Yapılandırma
 */

// Use relative origin for dynamic deployment (works on onrender.com, localhost, custom domains)
export const SITE_URL = typeof window !== 'undefined' ? window.location.origin : '';

export const siteConfig = {
  siteUrl: SITE_URL,
  domainDisplay: typeof window !== 'undefined' ? window.location.hostname : 'volkan-ozkanli-sigorta.onrender.com',

  // Acente Resmi Unvanı ve Yetkili Danışman Bilgileri
  agency: {
    name: 'Volkan Özkanlı Sigorta',
    title: 'Volkan Özkanlı Sigorta Aracılık Hizmetleri',
    legalName: 'Volkan Özkanlı Sigorta Aracılık Hizmetleri',
    shortName: 'Volkan Özkanlı',
    advisorName: 'Volkan Özkanlı',
    advisorRole: 'Finansal Danışman & Bireysel Emeklilik Uzman Fon Yöneticisi',
    parentCompany: 'AgeSA Hayat ve Emeklilik',
    parentCompanyLegal: 'AgeSA Hayat ve Emeklilik A.Ş.',
    authorizedAgency: 'AgeSA Yetkili Acentesi',
    tagline: 'AgeSA Hayat ve Emeklilik Yetkili Acentesi',
    subTagline: 'Geleceğinizi Uzman Fon Yönetimi ve Doğru Güvenceyle Planlayın',
  },

  // Hero Görseli
  hero: {
    image: '/images/photos/hero-family.jpg',
    imageAlt:
      'Volkan Özkanlı Sigorta Aracılık Hizmetleri — AgeSA Hayat ve Emeklilik Yetkili Acentesi',
  },

  // İletişim ve Gaziantep Şehitkamil Ofis Bilgileri
  contact: {
    phone: '0541 507 88 90',
    phoneRaw: '+905415078890',
    whatsapp: '905415078890',
    email: 'info@volkan-ozkanli-sigorta.com',
    address:
      'Mücahitler Mah. 52083 Nolu Sk. Yasem İş Merkezi No: 42/111 Şehitkamil / Gaziantep',
    city: 'Gaziantep',
    district: 'Şehitkamil',
    building: 'Yasem İş Merkezi No: 42/111',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Yasem+%C4%B0%C5%9F+Merkezi+M%C3%BCcahitler+Mah.+52083+Nolu+Sk.+No%3A42+%C5%9Eehitkamil+Gaziantep',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Yasem%20%C4%B0%C5%9F%20Merkezi%20M%C3%BCcahitler%20Mah.%2052083%20Nolu%20Sk.%20%C5%9Eehitkamil%20Gaziantep&t=&z=16&ie=UTF8&iwloc=&output=embed',
    whatsappDefaultMessage:
      'Merhaba Volkan Bey, web siteniz üzerinden ulaşıyorum. AgeSA Bireysel Emeklilik (BES), Hayat ve Sağlık sigortası çözümleri hakkında bilgi almak istiyorum.',
  },

  // Sosyal Medya (Yalnızca aktif Instagram hesabı)
  social: {
    instagram: 'https://www.instagram.com/danismanimvolkanozkanli/',
    instagramHandle: '@danismanimvolkanozkanli',
  },

  // Çalışma Saatleri
  workingHours: {
    weekday: 'Pazartesi - Cumartesi: 09:00 - 18:30',
    sunday: 'Pazar: Randevu ile Danışmanlık',
    emergency: 'WhatsApp & Telefon ile Hızlı Finansal Danışmanlık',
  },

  // Resmi TOBB Levha ve Yetki Bilgileri
  credentials: {
    tobbLevhaNo: 'G231116-BKID',
    authorizedAgency: 'AgeSA Hayat ve Emeklilik Yetkili Acentesi',
  },

  // Yasal ve KVKK Bilgileri
  legalMetadata: {
    companyTitle: 'Volkan Özkanlı Sigorta Aracılık Hizmetleri',
    ticaretSicilNo: '',
    mersisNo: '',
    vergiDairesi: '',
    kep: '',
    kvkkVersion: '2.0',
    kvkkEffectiveDate: '',
    cookiePolicyVersion: '2.0',
    cookiePolicyEffectiveDate: '',
  },

  // Bağlı Olunan Ana Şirket
  partnerCompanies: ['AgeSA Hayat ve Emeklilik A.Ş.'],
};
