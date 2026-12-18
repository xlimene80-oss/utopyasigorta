import {
  Baby,
  HeartPulse,
  Stethoscope,
  ShieldAlert,
  Building2,
} from 'lucide-react';
import GoldBarIcon from '../components/GoldBarIcon';

/**
 * Volkan Özkanlı Sigorta Aracılık Hizmetleri
 * AgeSA Hayat ve Emeklilik Yetkili Acentesi — 6 Temel Ürün & Hizmet Branşı
 */
export const AGESA_PRODUCTS = [
  {
    id: 'bes',
    name: 'Bireysel Emeklilik Sistemi (BES)',
    shortName: 'BES & FonPro',
    title: 'Bireysel Emeklilik Sistemi (BES) ve Devlet Katkısı',
    badge: '%20 Devlet Katkısı • FonPro',
    icon: GoldBarIcon,
    image: '/images/photos/bes.jpg',
    company: 'AgeSA Hayat ve Emeklilik',
    tags: ['%20 Devlet Katkısı', 'FonPro Uzman Fon Yönetimi', 'Altın & Döviz Fonları'],
    tagline:
      '%20 Devlet Katkısı avantajı ve Uzman Fon Yönetimi (FonPro) danışmanlığıyla birikimlerinizi enflasyona karşı büyütün.',
    summary:
      'Yatırdığınız her katkı payına ek %20 devlet katkısı kazanın; Bireysel Emeklilik Uzman Fon Yöneticisi Volkan Özkanlı ve AgeSA FonPro rehberliğiyle fon dağılımınızı piyasa koşullarına göre aktif yönetin.',
    highlights: [
      '%20 Devlet Katkısı ile birikiminize doğrudan ek kazanç avantajı',
      'Uzman Fon Yönetimi / FonPro ile altın, hisse ve döviz fonlarında aktif danışmanlık',
      'Yılda 12 kez fon dağılım değişikliği ve esnek ödeme / ara verme imkânı',
    ],
  },
  {
    id: 'cocuk_bes',
    name: '18 Yaş Altı Çocuğuma BES',
    shortName: '18 Yaş Altı BES',
    title: '18 Yaş Altı Çocuğuma BES',
    badge: 'Çocuklara Gelecek Birikimi',
    icon: Baby,
    image: '/images/photos/cocuk-bes.jpg',
    company: 'AgeSA Hayat ve Emeklilik',
    tags: ['0–18 Yaş Erken Birikim', 'Ayrı %20 Devlet Katkısı', 'Eğitim & Gelecek Fonu'],
    tagline:
      'Çocuklarınızın eğitimi ve yarınları için bugünden %20 devlet katkılı güçlü bir finansal başlangıç oluşturun.',
    summary:
      '0–18 yaş aralığındaki çocuklarınız adına başlatacağınız AgeSA Bireysel Emeklilik sözleşmesiyle hem erken yaşta sistemde kıdem kazandırın hem de her çocuğunuz için ayrı %20 devlet katkısı üst limitinden yararlanın.',
    highlights: [
      'Her çocuk için ebeveynlerden bağımsız ayrı %20 devlet katkısı hakkı',
      '18 yaşına kadar biriken süre avantajıyla erken emeklilik kıdemi',
      'Özel günlerde toplu ara ödeme ekleme ve uzman fon sepeti yönetimi',
    ],
  },
  {
    id: 'hayat',
    name: 'Hayat Sigortaları',
    shortName: 'Hayat Sigortaları',
    title: 'Hayat Sigortaları & Vergi Avantajlı Çözümler',
    badge: 'Vergi Avantajı • Aile Kalkanı',
    icon: HeartPulse,
    image: '/images/photos/hayat.jpg',
    company: 'AgeSA Hayat ve Emeklilik',
    tags: ['Hayat Güvencem', 'Kredim Güvende', 'Hayata Yatırım', 'Vergi Avantajı'],
    tagline:
      'Hayat Güvencem, Kredim Güvende, Hayata Yatırım ve Vergi Avantajlı Hayat Sigortalarıyla sevdiklerinizi koruyun.',
    summary:
      'Ailenizin yaşam standardını ve kredi yükümlülüklerinizi beklenmedik risklere karşı güvenceye alırken, döviz endeksli birikimli hayat poliçeleri ve gelir vergisi matrah indirimi avantajıyla geleceğe yatırım yapın.',
    highlights: [
      'Hayat Güvencem & Kredim Güvende ile vefat ve maluliyet risklerine tam kalkan',
      'Hayata Yatırım ile döviz/TL bazlı uzun vadeli birikim ve prim iadesi seçenekleri',
      'Ücretli çalışanlar ve serbest meslek erbapları için gelir vergisi indirim avantajı',
    ],
  },
  {
    id: 'saglik',
    name: 'Tamamlayıcı & Özel Sağlık',
    shortName: 'TSS & Özel Sağlık',
    title: 'Tamamlayıcı Sağlık Sigortası (TSS) ve Özel Sağlık',
    badge: 'SGK Fark Ücreti Yok',
    icon: Stethoscope,
    image: '/images/photos/saglik.jpg',
    company: 'AgeSA Sağlık Çözümleri',
    tags: ['Tamamlayıcı Sağlık (TSS)', 'Özel Sağlık (ÖSS)', 'Geniş Hastane Ağı'],
    tagline:
      'Gaziantep ve Türkiye genelindeki seçkin anlaşmalı özel hastanelerde fark ücreti ödemeden sağlık hizmeti alın.',
    summary:
      'SGK güvencenizi Tamamlayıcı Sağlık Sigortası (TSS) ile güçlendirin veya Özel Sağlık Sigortası (ÖSS) ile A+ hastanelerde kendiniz ve aileniz için yüksek standartlı muayene, tahlil ve ameliyat güvencesine sahip olun.',
    highlights: [
      'Yatarak tedavilerde %100 limitsiz ameliyat, yoğun bakım ve oda-refakatçi teminatı',
      'Ayakta muayene, laboratuvar, röntgen, MR ve fizik tedavi teminatları',
      'Bireysel ve aile paketlerinde bütçe dostu prim ve taksit seçenekleri',
    ],
  },
  {
    id: 'ferdi_kaza',
    name: 'Ferdi Kaza Sigortası',
    shortName: 'Ferdi Kaza',
    title: 'Ferdi Kaza Sigortası',
    badge: '7/24 Kaza Güvencesi',
    icon: ShieldAlert,
    image: '/images/photos/ferdi-kaza.jpg',
    company: 'AgeSA Hayat ve Emeklilik',
    tags: ['Vefat & Kalıcı Maluliyet', 'Tedavi Giderleri', 'Ekonomik Yıllık Prim'],
    tagline:
      'Günlük yaşamda ve çalışma hayatında karşılaşabileceğiniz beklenmedik kazalara karşı 7/24 finansal koruma.',
    summary:
      'Yurt içinde ve yurt dışında 7/24 geçerli Ferdi Kaza Sigortası ile ani kazalar sonucu oluşabilecek vefat, sürekli sakatlık ve kaza tedavi giderlerine karşı kendinizi ve ailenizi çok ekonomik yıllık primlerle koruma altına alın.',
    highlights: [
      'Dünyanın her yerinde 7/24 geçerli kaza sonucu vefat ve tam/kısmi maluliyet teminatı',
      'Kaza kaynaklı tıbbi tedavi masrafları ve asistans destek paketleri',
      'Hızlı poliçeleştirme ve gelir vergisi matrahından indirim imkânı',
    ],
  },
  {
    id: 'kurumsal',
    name: 'Kurumsal Çözümler',
    shortName: 'Kurumsal BES & Hayat',
    title: 'Kurumsal Çözümler (İşveren Grup Emeklilik / OKS & Grup Hayat)',
    badge: 'Şirketlere Vergi Avantajı',
    icon: Building2,
    image: '/images/photos/kurumsal.jpg',
    company: 'AgeSA Hayat ve Emeklilik',
    tags: ['İşveren Grup Emeklilik', 'Otomatik Katılım (OKS)', 'Grup Hayat Sigortası'],
    tagline:
      'İşletmeniz için vergi avantajlı İşveren Grup Emeklilik, OKS yönetimi ve Grup Hayat Sigortası çözümleri.',
    summary:
      'Şirketinizin çalışan bağlılığını ve motivasyonunu artırırken kurumlar vergisi matrah indiriminden yararlanın. İşveren katkılı Grup BES, Otomatik Katılım Sistemi (OKS) kurulumu ve Grup Hayat poliçelerinde uçtan uca kurumsal danışmanlık sunuyoruz.',
    highlights: [
      'İşveren katkılı Grup Emeklilik ödemelerinde kurumlar vergisi gider indirimi avantajı',
      'Otomatik Katılım (OKS) operasyonel kurulum ve çalışan fon bilgilendirme desteği',
      'Grup Hayat ve Grup Ferdi Kaza poliçeleriyle çalışanlarınıza kurumsal güvence',
    ],
  },
];

export function getProductById(productId) {
  return AGESA_PRODUCTS.find((p) => p.id === productId) || AGESA_PRODUCTS[0];
}
