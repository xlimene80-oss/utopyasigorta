/**
 * Ütopya Sigorta - Allianz Yetkili Acentesi
 * Merkezi Site Yapılandırması ve Varsayılanlar
 *
 * KRİTİK KURAL: Telefon, WhatsApp, adres, e-posta, SEDDK LEVHA No, MERSİS No,
 * Allianz Bayi Kodu ve SEGEM teknik personel kayıtları varsayılan olarak BOŞ ("") bırakılır.
 * Yalnızca Yönetici Panelinden doldurulup veritabanına kaydedildiğinde ön yüzde koşullu gösterilir.
 */

export const SITE_URL = 'https://utopyasigorta.onrender.com';

export const siteConfig = {
  siteUrl: SITE_URL,

  // Acente Resmi Unvanı ve Temel Bilgileri
  agency: {
    name: 'Ütopya Sigorta',
    title: 'Ütopya Sigorta - Allianz Yetkili Acentesi',
    legalName: 'Ütopya Sigorta - Allianz Yetkili Acentesi',
    shortName: 'Ütopya',
    tagline: 'Allianz Yetkili Acentesi',
    subTagline: 'Ailenizin ve Emeğinizin Güvenli Limanı',
    quotePromise: 'Şeffaf teminatlar ve birebir acente danışmanlığıyla yanınızdayız.',
    authorizedAgency: 'Allianz Yetkili Acentesi',
    authorizedAgencyNotice: 'Allianz Yetkili Acentesi',
  },

  // Hero Yerel Fotoğrafı (Doğal gün ışığında aile odaklı)
  hero: {
    image: '/images/photos/hero-family.jpg',
    imageAlt: 'Doğal gün ışığında gülümseyen aile — Ütopya Sigorta Allianz Yetkili Acentesi',
  },

  // İletişim Bilgileri (Admin panelinden doldurulana kadar boş)
  contact: {
    phone: '',
    phoneRaw: '',
    whatsapp: '',
    email: '',
    address: '',
    city: '',
    district: '',
    mapsUrl: '',
    whatsappDefaultMessage:
      'Merhaba Ütopya Sigorta, web sitenizden ulaşıyorum. Allianz sigorta teklifleri ve poliçe danışmanlığı hakkında bilgi alabilir miyim?',
  },

  // Çalışma Saatleri
  workingHours: {
    weekday: 'Pazartesi - Cumartesi: 08:30 - 18:00',
    sunday: 'Pazar: Kapalı',
    emergency: '7/24 Hasar Danışmanlığı',
  },

  // Resmi Levha ve Yetki Bilgileri (Admin panelinden doldurulana kadar boş)
  credentials: {
    seddkLevhaNo: '',
    saikStatus: '',
    allianzAgentCode: '',
    allianzAgency: 'Allianz Yetkili Acentesi',
    segemStaff: [],
  },

  // Yasal ve KVKK Sicil Bilgileri (Admin panelinden doldurulana kadar boş)
  legalMetadata: {
    companyTitle: 'Ütopya Sigorta - Allianz Yetkili Acentesi',
    ticaretSicilNo: '',
    mersisNo: '',
    vergiDairesi: '',
    kep: '',
    kvkkVersion: '1.1',
    kvkkEffectiveDate: '',
    cookiePolicyVersion: '1.1',
    cookiePolicyEffectiveDate: '',
  },

  // Yalnızca Allianz Şirketleri (Diğer şirketler yer almaz)
  partnerCompanies: [
    'Allianz Sigorta A.Ş.',
    'Allianz Yaşam ve Emeklilik A.Ş.',
  ],

  // Doğrulanmamış sahte metrik veya örnek yorum gösterilmez
  stats: {},
  testimonials: [],
};
