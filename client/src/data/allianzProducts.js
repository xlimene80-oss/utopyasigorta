import {
  Car,
  Shield,
  Stethoscope,
  Home,
  KeyRound,
  Building,
  HeartPulse,
  Plane,
  Zap,
  PawPrint,
  Signpost,
} from 'lucide-react';
import GoldBarIcon from '../components/GoldBarIcon';

/**
 * Ana Sayfa 10 Temel Allianz Sigorta Ürünü Vitrini
 * Her kartın kendine özgü, doğal gün ışığında çekilmiş yerel fotoğrafı vardır.
 * Yalnızca Allianz Sigorta A.Ş. ve Allianz Yaşam ve Emeklilik A.Ş. ürünleri yer alır.
 */
export const FLAGSHIP_PRODUCTS = [
  {
    id: 'tamamlayici-saglik',
    categoryId: 'saglik',
    title: 'Tamamlayıcı Sağlık Sigortası',
    shortTitle: 'Tamamlayıcı Sağlık (TSS)',
    badge: 'SGK Farkı Yok',
    icon: Stethoscope,
    image: '/images/photos/saglik.jpg',
    company: 'Allianz Sigorta A.Ş.',
    quoteTab: 'saglik',
    quoteProduct: 'Tamamlayıcı Sağlık Sigortası (TSS)',
    presetFields: { healthType: 'tamamlayici' },
    summary:
      'Allianz anlaşmalı özel hastanelerde sadece yasal SGK katılım payı ödeyerek yüksek standartlı tedavi olun.',
    highlights: [
      'Yatarak tedavilerde %100 limitsiz güvence',
      'Ayakta muayene, tahlil ve görüntüleme',
    ],
  },
  {
    id: 'bireysel-emeklilik',
    categoryId: 'bes',
    title: 'Bireysel Emeklilik (BES)',
    shortTitle: 'BES (%20 Katkı)',
    badge: '%20 Devlet Katkısı',
    icon: GoldBarIcon,
    image: '/images/photos/bes.jpg',
    company: 'Allianz Yaşam ve Emeklilik A.Ş.',
    quoteTab: 'bes',
    quoteProduct: 'Bireysel Emeklilik (BES - %20 Devlet Katkısı)',
    summary:
      '%20 devlet katkısı ve altın / kıymetli maden fonu seçenekleriyle geleceğinizi bugünden güvenle biriktirin.',
    highlights: [
      'Her katkı payına %20 devlet katkısı',
      'Altın ve uzman fon yönetimi seçeneği',
    ],
  },
  {
    id: 'allianz-kasko',
    categoryId: 'arac',
    title: 'Allianz Kasko Sigortası',
    shortTitle: 'Allianz Kasko',
    badge: 'En Çok Tercih Edilen',
    icon: Car,
    image: '/images/photos/kasko.jpg',
    company: 'Allianz Sigorta A.Ş.',
    quoteTab: 'kasko',
    quoteProduct: 'Allianz Kasko Sigortası',
    summary:
      'Aracınızı çarpma, hırsızlık, sel ve dolu risklerine karşı Mini, Eko veya Kapsamlı paketlerle koruyun.',
    highlights: [
      '7/24 çekici, yol yardım ve ikame araç',
      'Anlaşmalı yetkili servis & mini onarım',
    ],
  },
  {
    id: 'zorunlu-trafik-imm',
    categoryId: 'arac',
    title: 'Zorunlu Trafik Sigortası & İMM',
    shortTitle: 'Trafik & İMM',
    badge: 'Yasal Zorunluluk',
    icon: Shield,
    image: '/images/photos/trafik.jpg',
    company: 'Allianz Sigorta A.Ş.',
    quoteTab: 'trafik',
    quoteProduct: 'Zorunlu Trafik Sigortası & Sınırsız İMM',
    summary:
      'Zorunlu trafik poliçenizi yüksek/limitsiz İhtiyari Mali Mesuliyet (İMM) kalkanıyla eksiksiz güçlendirin.',
    highlights: [
      'Üçüncü şahıs maddi & bedeni koruma',
      'Yüksek hasarlara karşı sınırsız İMM',
    ],
  },
  {
    id: 'dask-deprem',
    categoryId: 'konut',
    title: 'DASK (Zorunlu Deprem Sigortası)',
    shortTitle: 'DASK',
    badge: 'Yasal Zorunluluk',
    icon: Building,
    image: '/images/photos/dask.jpg',
    company: 'Allianz Sigorta A.Ş.',
    quoteTab: 'konut',
    quoteProduct: 'DASK (Zorunlu Deprem Sigortası)',
    presetFields: { buildingType: 'sadece-dask' },
    summary:
      'Deprem ve depremin yol açtığı yangın, yer kayması hasarlarına karşı konut binanız için resmi güvence.',
    highlights: [
      'Tapu ve abonelikler için anında poliçe',
      'Güncel resmi m² teminat hesaplaması',
    ],
  },
  {
    id: 'konut-sigortasi',
    categoryId: 'konut',
    title: 'Konut Sigortası',
    shortTitle: 'Konut (Yuvam)',
    badge: 'Ev & Eşya Koruması',
    icon: Home,
    image: '/images/photos/konut.jpg',
    company: 'Allianz Sigorta A.Ş.',
    quoteTab: 'konut',
    quoteProduct: 'Allianz Yuvam Konut Sigortası',
    presetFields: { buildingType: 'ev-sahibi' },
    summary:
      'Evinizi ve eşyalarınızı yangın, hırsızlık, su baskını ve DASK limitini aşan deprem risklerine karşı koruyun.',
    highlights: [
      'Bina, eşya ve ek deprem güvencesi',
      'Ücretsiz çilingir, tesisat ve kombi bakımı',
    ],
  },
  {
    id: 'kiraci-konut',
    categoryId: 'konut',
    title: 'Kiracı Konut Sigortası',
    shortTitle: 'Kiracı Konut',
    badge: 'Kiracılara Özel',
    icon: KeyRound,
    image: '/images/photos/kiraci.jpg',
    company: 'Allianz Sigorta A.Ş.',
    quoteTab: 'konut',
    quoteProduct: 'Kiracı Konut & Eşya Sigortası',
    presetFields: { buildingType: 'kiraci' },
    summary:
      'Kiralık evinizdeki tüm ev eşyalarınızı, elektronik cihazlarınızı ve komşuluk sorumluluğunuzu ekonomik primle koruyun.',
    highlights: [
      'Sadece eşya & kiracı sorumluluk teminatı',
      'Hırsızlık, su baskını ve asistans desteği',
    ],
  },
  {
    id: 'seyahat-saglik',
    categoryId: 'seyahat',
    title: 'Seyahat Sağlık Sigortası',
    shortTitle: 'Seyahat Sağlık',
    badge: 'Vize Uyumlu (30.000 €)',
    icon: Plane,
    image: '/images/photos/seyahat.jpg',
    company: 'Allianz Sigorta A.Ş.',
    quoteTab: 'seyahat',
    quoteProduct: 'Yurt Dışı / Schengen Seyahat Sağlık Sigortası',
    summary:
      'Schengen vizesi ve yurt içi/yurt dışı seyahatlerinizde acil sağlık, tıbbi nakil ve bagaj kaybına karşı 7/24 güvence.',
    highlights: [
      'Tüm konsolosluklarda geçerli poliçe',
      'Acil tedavi ve bagaj kaybı teminatı',
    ],
  },
  {
    id: 'elektrikli-motosiklet-kasko',
    categoryId: 'arac',
    title: 'Elektrikli Araç & Motosiklet Kaskosu',
    shortTitle: 'Elektrikli & Moto',
    badge: 'Yeni Nesil Koruma',
    icon: Zap,
    image: '/images/photos/elektrikli-arac.jpg',
    company: 'Allianz Sigorta A.Ş.',
    quoteTab: 'kasko',
    quoteProduct: 'Elektrikli Araç & Motosiklet Kaskosu',
    summary:
      'Elektrikli araçların batarya ve şarj ekipmanları ile motosiklet sürücülerinin sürüş güvenliği için özel kasko.',
    highlights: [
      'Batarya, duvar ünitesi ve şarj kablosu',
      'Şarj bitmesinde ücretsiz istasyon çekici',
    ],
  },
  {
    id: 'evcil-hayvan-pati',
    categoryId: 'evcil_hayvan',
    title: 'Evcil Hayvan / Pati Sigortası',
    shortTitle: 'Pati Sigortası',
    badge: 'Tüm Veterinerler',
    icon: PawPrint,
    image: '/images/photos/evcil-hayvan.jpg',
    company: 'Allianz Sigorta A.Ş.',
    quoteTab: 'evcil_hayvan',
    quoteProduct: 'Evcil Hayvan / Pati Sağlık Sigortası',
    summary:
      'Sevimli Dostum ile kedi ve köpeğinizin muayene, ameliyat ve acil veteriner masraflarını tüm kliniklerde koruyun.',
    highlights: [
      'Anlaşmalı kurum şartı olmadan geçerli',
      'Ayakta tedavi, ameliyat ve acil kaza',
    ],
  },
];

/**
 * Allianz Türkiye 8 Ana Kategori Detay Yapısı (Mega Menü, Footer & Kategori Filtreleri)
 */
export const ALLIANZ_CATEGORIES = [
  {
    id: 'bes',
    name: 'Bireysel Emeklilik (BES)',
    shortName: 'BES',
    icon: GoldBarIcon,
    quoteTab: 'bes',
    photo: '/images/photos/bes.jpg',
    company: 'Allianz Yaşam ve Emeklilik A.Ş.',
    tagline:
      '%20 devlet katkısı ve değerli maden / altın fonu seçenekleriyle geleceğinizi bugünden güvenle planlayın.',
    products: [
      {
        id: 'kisiye-ozel-bes',
        title: 'Kişiye Özel Bireysel Emeklilik Planı',
        badge: '%20 Devlet Katkısı',
        image: '/images/photos/bes.jpg',
        quoteTab: 'bes',
        quoteProduct: 'Kişiye Özel BES',
        summary:
          'Bütçenize ve emeklilik hedeflerinize göre katkı payınızı özgürce belirleyebileceğiniz, altın ve uzman fon yönetimiyle birikimlerinizi büyüten Allianz Yaşam ve Emeklilik planı.',
        highlights: [
          'Yatırdığınız her katkı payına %20 devlet katkısı avantajı',
          'Altın, kıymetli madenler ve uzman fon sepetlerinde yılda 12 kez fon değişikliği hakkı',
          'Ödemelere ara verme ve katkı payını dilediğiniz zaman güncelleme esnekliği',
        ],
      },
      {
        id: 'cocugumla-buyuyen-bes',
        title: 'Çocuğumla Büyüyen Bireysel Emeklilik',
        badge: '18 Yaş Altı • %20 Katkı',
        image: '/images/photos/hayat.jpg',
        quoteTab: 'bes',
        quoteProduct: 'Çocuğum İçin BES',
        summary:
          '0–18 yaş arasındaki çocuklarınız için bugünden düzenli birikim yapın; eğitim, kariyer ve yetişkinlik hayatlarına güçlü bir başlangıç armağan edin.',
        highlights: [
          '18 yaş altı her çocuk için ayrı %20 devlet katkısı hakkı',
          'Doğum günleri ve özel günlerde ek katkı payı ekleme imkânı',
          'Allianz fon portföyleriyle enflasyona karşı uzun vadeli koruma',
        ],
      },
      {
        id: 'oks-yurtdisi-bes',
        title: 'Otomatik Katılım (OKS) & Yurt Dışı BES',
        badge: 'Çalışan & Yurt Dışı',
        image: '/images/photos/diger.jpg',
        quoteTab: 'bes',
        quoteProduct: 'OKS / Yurt Dışı BES',
        summary:
          'Çalışanlara özel Otomatik Katılım Sistemi yönetimi ile yurt dışında yaşayan Türk vatandaşlarına yönelik avantajlı bireysel emeklilik çözümleri.',
        highlights: [
          'OKS çalışanları için %20 devlet katkısı ve başlangıç avantajları',
          'Yurt dışında yaşayan vatandaşlar için Türkiye’de güvenli emeklilik birikimi',
          'Dijital takip ve birebir acente danışmanlığı ile şeffaf fon performansı',
        ],
      },
    ],
  },
  {
    id: 'arac',
    name: 'Araç Sigortaları',
    shortName: 'Araç',
    icon: Car,
    quoteTab: 'kasko',
    photo: '/images/photos/kasko.jpg',
    company: 'Allianz Sigorta A.Ş.',
    tagline:
      'Kasko, Zorunlu Trafik, Sınırsız İMM ve Elektrikli Araç & Motosiklet çözümleriyle her kilometrede tam güvence.',
    products: [
      {
        id: 'kasko',
        title: 'Allianz Kasko Sigortası',
        badge: 'En Çok Tercih Edilen',
        image: '/images/photos/kasko.jpg',
        quoteTab: 'kasko',
        quoteProduct: 'Allianz Kasko Sigortası',
        summary:
          'Aracınızı çarpma, çarpışma, yanma, hırsızlık, sel, dolu ve doğal afetlere karşı bütçenize en uygun Mini, Eko veya Kapsamlı paket seçenekleriyle koruyun.',
        highlights: [
          '7/24 kesintisiz çekici, yol yardım ve ikame araç hizmeti',
          'Anlaşmalı yetkili ve özel servislerde hasarsızlık korumalı onarım',
          'Mini onarım, cam kırılması, anahtar kaybı ve kişisel eşya teminatları',
        ],
      },
      {
        id: 'trafik-imm',
        title: 'Zorunlu Trafik Sigortası & Sınırsız İMM',
        badge: 'Yasal Zorunluluk',
        image: '/images/photos/trafik.jpg',
        quoteTab: 'trafik',
        quoteProduct: 'Zorunlu Trafik Sigortası & İMM',
        summary:
          'Karayolları Trafik Kanunu gereği zorunlu olan trafik poliçenizi, yüksek hasar maliyetlerine karşı limitsiz İhtiyari Mali Mesuliyet (İMM) kalkanıyla güçlendirin.',
        highlights: [
          'Üçüncü şahıslara verilebilecek maddi ve bedeni zararların yasal güvencesi',
          'Yüksek bedelli araç hasarlarına karşı sınırsız/yüksek limitli İMM ek koruması',
          'Hasarsızlık basamağınıza göre en avantajlı Allianz tarife avantajı',
        ],
      },
      {
        id: 'elektrikli-motosiklet-kasko',
        title: 'Elektrikli Araç & Motosiklet Kaskosu',
        badge: 'Yeni Nesil Koruma',
        image: '/images/photos/elektrikli-arac.jpg',
        quoteTab: 'kasko',
        quoteProduct: 'Elektrikli Araç & Motosiklet Kaskosu',
        summary:
          'Elektrikli araçların batarya, şarj kablosu ve duvar ünitesi riskleri ile motosiklet sürücülerinin ekipman ve sürüş güvenliği için özel tasarlanmış kasko çözümleri.',
        highlights: [
          'Elektrikli araçlarda batarya, mobil şarj istasyonu ve şarj kablosu teminatı',
          'Şarj bitmesi durumunda en yakın istasyona ücretsiz çekici desteği',
          'Motosikletler için kaza, çalınma ve koruyucu ekipman güvencesi',
        ],
      },
    ],
  },
  {
    id: 'saglik',
    name: 'Özel Sağlık Sigortaları',
    shortName: 'Sağlık',
    icon: Stethoscope,
    quoteTab: 'saglik',
    photo: '/images/photos/saglik.jpg',
    company: 'Allianz Sigorta A.Ş.',
    tagline:
      'Tamamlayıcı Sağlık (TSS), Modüler ÖSS, Dijital Doktorum ve Kritik Hastalık çözümleri.',
    products: [
      {
        id: 'tss',
        title: 'Tamamlayıcı Sağlık Sigortası (TSS)',
        badge: 'Ekonomik & Kapsamlı',
        image: '/images/photos/saglik.jpg',
        quoteTab: 'saglik',
        quoteProduct: 'Tamamlayıcı Sağlık Sigortası (TSS)',
        presetFields: { healthType: 'tamamlayici' },
        summary:
          'SGK güvencenizi Allianz ile tamamlayın; anlaşmalı özel hastanelerde sadece yasal SGK katılım payını ödeyerek yüksek standartlı muayene ve tedavi hizmeti alın.',
        highlights: [
          'Yatarak tedavilerde %100 limitsiz ameliyat, yoğun bakım ve oda teminatı',
          'Yılda 10 adede kadar ayakta muayene, tahlil, röntgen ve fizik tedavi',
          'Türkiye genelinde geniş anlaşmalı özel hastane ağı',
        ],
      },
      {
        id: 'oss-moduler',
        title: 'Modüler & Özel Sağlık Sigortası (ÖSS)',
        badge: 'Prestijli Sağlık Ağı',
        image: '/images/photos/oss.jpg',
        quoteTab: 'saglik',
        quoteProduct: 'Modüler / Özel Sağlık Sigortası (ÖSS)',
        presetFields: { healthType: 'moduler-ozel' },
        summary:
          'SGK şartı olmaksızın A+ elit hastanelerde tedavi olun. Modüler yapı sayesinde yatarak, ayakta, doğum ve yurt dışı teminatlarını kendi ihtiyacınıza göre oluşturun.',
        highlights: [
          'Türkiye’nin önde gelen A+ hastanelerinde ve isteğe bağlı yurt dışında geçerlilik',
          'Ömür Boyu Yenileme Garantisi (ÖBYG) kazanma imkânı',
          'Check-up, diş bakım paketi, psikolojik danışmanlık ve diyetisyen desteği',
        ],
      },
      {
        id: 'dijital-yabanci-kritik',
        title: 'Dijital Doktorum, Yabancı & Kritik Hastalık',
        badge: 'Özel İhtiyaçlar',
        image: '/images/photos/hero-family.jpg',
        quoteTab: 'saglik',
        quoteProduct: 'Yabancı / Kritik Hastalık / Dijital Doktorum',
        presetFields: { healthType: 'kritik-dijital' },
        summary:
          'Online uzman doktor görüşmesi sunan Dijital Doktorum, ikamet izni için geçerli Yabancı Sağlık ve kritik hastalıklara karşı nakdi destek sağlayan sağlık sigortaları.',
        highlights: [
          'Dijital Doktorum ile evden çıkmadan uzman hekimlerle görüntülü görüşme',
          'Göç İdaresi ikamet izni mevzuatına %100 uyumlu Yabancı Sağlık Poliçesi',
          'Kritik hastalık tanısında nakdi tazminat ve profesyonel destek',
        ],
      },
    ],
  },
  {
    id: 'konut',
    name: 'Ev ve İşyeri Sigortaları',
    shortName: 'Ev & İşyeri',
    icon: Home,
    quoteTab: 'konut',
    photo: '/images/photos/konut.jpg',
    company: 'Allianz Sigorta A.Ş.',
    tagline:
      'DASK, Konut Sigortası, Kiracı Konut Sigortası ve İş Yerim paketleriyle yuvanızı ve emeğinizi koruyun.',
    products: [
      {
        id: 'dask',
        title: 'DASK (Zorunlu Deprem Sigortası)',
        badge: 'Yasal Zorunluluk',
        image: '/images/photos/dask.jpg',
        quoteTab: 'konut',
        quoteProduct: 'DASK (Zorunlu Deprem Sigortası)',
        presetFields: { buildingType: 'sadece-dask' },
        summary:
          'Deprem ve depremin doğrudan yol açtığı yangın, infilak, tsunami ve yer kayması kaynaklı bina hasarlarını teminat altına alan resmi zorunlu deprem sigortası.',
        highlights: [
          'Tapu, elektrik, su ve doğalgaz abonelik işlemleri için dakikalar içinde poliçe',
          'Resmi tarife ve güncel metrekare bedelleriyle eksiksiz teminat hesabı',
          'Yenileme dönemlerinde kesintisiz hasarsızlık ve erken hatırlatma takibi',
        ],
      },
      {
        id: 'yuvam-konut',
        title: 'Konut Sigortası (Allianz Yuvam)',
        badge: 'Ev & Eşya Huzuru',
        image: '/images/photos/konut.jpg',
        quoteTab: 'konut',
        quoteProduct: 'Konut Sigortası (Allianz Yuvam)',
        presetFields: { buildingType: 'ev-sahibi' },
        summary:
          'Ev sahipleri için yangın, hırsızlık, dahili su baskını, cam kırılması, elektronik cihaz arızaları ve DASK üstü deprem teminatlı kapsamlı konut güvencesi.',
        highlights: [
          'Bina + eşya güvencesi ve komşuluk mali sorumluluk teminatı',
          'Ücretsiz çilingir, camcı, tesisatçı, kombi ve klima bakım asistans hizmetleri',
          'Deprem sonrası DASK limitini aşan bina ve eşya hasarları için ek deprem koruması',
        ],
      },
      {
        id: 'kiraci-konut-sigortasi',
        title: 'Kiracı Konut Sigortası',
        badge: 'Kiracılara Özel',
        image: '/images/photos/kiraci.jpg',
        quoteTab: 'konut',
        quoteProduct: 'Kiracı Konut Sigortası',
        presetFields: { buildingType: 'kiraci' },
        summary:
          'Kirada oturduğunuz evdeki mobilya, beyaz eşya, elektronik cihazlar ve boya/badana masraflarını hırsızlık, yangın ve su baskınına karşı ekonomik primle koruyun.',
        highlights: [
          'Sadece ev eşyaları ve kiracı sorumluluğuna odaklı bütçe dostu poliçe',
          'Komşulara veya ev sahibine karşı doğabilecek su/yangın sorumluluk teminatı',
          '7/24 ücretsiz çilingir, camcı ve tesisat asistans desteği',
        ],
      },
      {
        id: 'isyerim-site',
        title: 'İş Yerim, KOBİ & Site Ortak Alan Sigortası',
        badge: 'Ticari Güvence',
        image: '/images/photos/diger.jpg',
        quoteTab: 'konut',
        quoteProduct: 'İş Yerim / Site Sigortası',
        presetFields: { buildingType: 'isyeri' },
        summary:
          'Ofis, mağaza, atölye, fabrika ve apartman/site ortak alanlarını yangın, makine kırılması, emtia, iş durması ve 3. şahıs sorumluluk risklerine karşı koruyun.',
        highlights: [
          'İş yeri binası, demirbaşlar, stok/emtia, elektronik cihaz ve kasa güvencesi',
          'İşveren mali mesuliyet, komşuluk sorumluluğu ve iş durması teminatları',
          'Apartman ve sitelerde asansör, jeneratör ve ortak alanlara özel paketler',
        ],
      },
    ],
  },
  {
    id: 'hayat',
    name: 'Bireysel Hayat Sigortaları',
    shortName: 'Hayat',
    icon: HeartPulse,
    quoteTab: 'hayat',
    photo: '/images/photos/hayat.jpg',
    company: 'Allianz Yaşam ve Emeklilik A.Ş.',
    tagline:
      'Yaşamaya Değer, Geri Ödeyen ve Yıllık Hayat sigortalarıyla sevdiklerinizin geleceğini koruyun.',
    products: [
      {
        id: 'yasamaya-deger',
        title: 'Yaşamaya Değer Sigortası (TL / USD)',
        badge: 'Birikim + Güvence',
        image: '/images/photos/hayat.jpg',
        quoteTab: 'hayat',
        quoteProduct: 'Yaşamaya Değer Hayat Sigortası',
        summary:
          'Hem sevdiklerinizi beklenmedik yaşam risklerine karşı güvenceye alın hem de döviz (USD) veya TL bazında disiplinli uzun vadeli birikim oluşturun.',
        highlights: [
          'Süre sonunda biriken tutarı toplu olarak alma veya güvence devamı',
          'Gelir vergisi matrahından indirim (vergi avantajı) imkânı',
          'USD veya TL seçenekleriyle kur ve enflasyon karşısında koruma',
        ],
      },
      {
        id: 'geri-odeyen-hayat',
        title: 'Geri Ödeyen & Her An Yanında Sigortası',
        badge: 'Prim İadeli Koruma',
        image: '/images/photos/hero-family.jpg',
        quoteTab: 'hayat',
        quoteProduct: 'Geri Ödeyen Hayat Sigortası',
        summary:
          'Poliçe süresi boyunca yüksek yaşam teminatı sunan, süre sonunda hiçbir risk gerçekleşmediğinde ödediğiniz primleri geri alabileceğiniz akıllı hayat sigortası.',
        highlights: [
          'Süre sonunda risksiz tamamlanan poliçede ödenen primlerin iade avantajı',
          'Vefat ve kaza sonucu maluliyet durumlarında ailenize güçlü finansal kalkan',
          'Ücretli çalışanlar ve serbest meslek sahipleri için vergi avantajı',
        ],
      },
      {
        id: 'yillik-hayat',
        title: 'Yıllık Hayat Sigortası',
        badge: 'Ekonomik Koruma',
        image: '/images/photos/bes.jpg',
        quoteTab: 'hayat',
        quoteProduct: 'Yıllık Hayat Sigortası',
        summary:
          'Uygun yıllık primlerle kendinizi ve ailenizi beklenmedik vefat ve maluliyet risklerine karşı güvence altına alan sade ve etkili koruma poliçesi.',
        highlights: [
          'İhtiyacınıza göre belirlenen esnek teminat tutarları',
          'Kredi borçları ve aile yaşam standartlarını koruyan hızlı tazminat',
          'Her yıl kolayca yenilenebilen bütçe dostu prim yapısı',
        ],
      },
    ],
  },
  {
    id: 'seyahat',
    name: 'Seyahat Sağlık Sigortası',
    shortName: 'Seyahat',
    icon: Plane,
    quoteTab: 'seyahat',
    photo: '/images/photos/seyahat.jpg',
    company: 'Allianz Sigorta A.Ş.',
    tagline:
      'Yurt dışı Schengen vize uyumlu ve yurt içi seyahatlerde acil sağlık & bagaj güvencesi.',
    products: [
      {
        id: 'yurtdisi-seyahat',
        title: 'Yurt Dışı & Schengen Seyahat Sağlık Sigortası',
        badge: 'Vize Uyumlu (30.000 €)',
        image: '/images/photos/seyahat.jpg',
        quoteTab: 'seyahat',
        quoteProduct: 'Yurt Dışı Seyahat Sağlık',
        summary:
          'Avrupa (Schengen) ve tüm dünya seyahatlerinizde konsolosluk vize şartlarına tam uyumlu, ani hastalık, kaza ve seyahat aksaklıklarına karşı 7/24 destek.',
        highlights: [
          '30.000 Euro ve üzeri teminatlı, tüm konsolosluklarca geçerli poliçe',
          'Acil tıbbi tedavi, hastane yatışı, tıbbi nakil ve ilaç giderleri',
          'Bagaj kaybı/gecikmesi, uçuş iptali ve 7/24 Türkçe uluslararası asistans',
        ],
      },
      {
        id: 'yurtici-seyahat',
        title: 'Yurt İçi & Eğitim Seyahat Sigortası',
        badge: 'Tatil & Öğrenci',
        image: '/images/photos/kasko.jpg',
        quoteTab: 'seyahat',
        quoteProduct: 'Yurt İçi / Öğrenci Seyahat',
        summary:
          'Yurt içi tatil, iş gezisi veya yurt dışı dil okulu / Erasmus eğitim programları için sürenize özel hazırlanan esnek seyahat koruma poliçeleri.',
        highlights: [
          'Yurt içi seyahatlerde kaza, acil sağlık ve konaklama iptali güvencesi',
          'Yurt dışında eğitim gören öğrenciler için uzun süreli ekonomik tarife',
          'Dakikalar içinde dijital ortamda anında poliçe teslimi',
        ],
      },
    ],
  },
  {
    id: 'evcil_hayvan',
    name: 'Evcil Hayvan Sigortası',
    shortName: 'Evcil Hayvan',
    icon: PawPrint,
    quoteTab: 'evcil_hayvan',
    photo: '/images/photos/evcil-hayvan.jpg',
    company: 'Allianz Sigorta A.Ş.',
    tagline:
      'Sevimli Dostum / Patili Dostum ile kedi ve köpeğinizin veteriner masrafları güvende.',
    products: [
      {
        id: 'patili-dostum',
        title: 'Evcil Hayvan / Pati Sigortası (Sevimli Dostum)',
        badge: 'Tüm Veterinerlerde Geçerli',
        image: '/images/photos/evcil-hayvan.jpg',
        quoteTab: 'evcil_hayvan',
        quoteProduct: 'Evcil Hayvan / Pati Sigortası',
        summary:
          'Mini, Midi, Maxi ve Premium paket seçenekleriyle patili dostlarınızın hastalık, kaza, ameliyat ve acil veteriner masraflarını Türkiye’deki tüm kliniklerde güvenceye alın.',
        highlights: [
          'Anlaşmalı kurum zorunluluğu yok — dilediğiniz veteriner kliniğinde geçerli',
          'Ayakta tedavi (muayene, tahlil, röntgen) ve yatarak ameliyat/klinik giderleri',
          'Seçili paketlerde aşı teminatı, 3. şahıs sorumluluk ve Ömür Boyu Yenileme fırsatı',
        ],
      },
    ],
  },
  {
    id: 'diger',
    name: 'Diğer Ürünler',
    shortName: 'Diğer',
    icon: Signpost,
    quoteTab: 'diger',
    photo: '/images/photos/diger.jpg',
    company: 'Allianz Sigorta A.Ş.',
    tagline:
      'Ferdi Kaza, Siber Güvence, Tarım, Tekne, Nakliyat ve Mesleki Sorumluluk sigortaları.',
    products: [
      {
        id: 'ferdi-kaza',
        title: 'Ferdi Kaza & Kişisel Güvence Sigortası',
        badge: 'Aile Kalkanı',
        image: '/images/photos/hero-family.jpg',
        quoteTab: 'diger',
        quoteProduct: 'Ferdi Kaza Sigortası',
        summary:
          'Günlük hayatta, iş yerinde veya seyahatte yaşanabilecek beklenmedik kazalara karşı tedavi masrafları, maluliyet ve vefat teminatlarıyla ekonomik aile koruması.',
        highlights: [
          'Dünyanın her yerinde 7/24 geçerli kapsamlı kaza güvencesi',
          'Kaza sonucu tedavi masrafları ve gündelik iş göremezlik desteği',
          'Deprem teminatı eklenebilen yüksek limitli bütçe dostu poliçeler',
        ],
      },
      {
        id: 'siber-guvence',
        title: 'Siber Güvence & Mesleki Sorumluluk',
        badge: 'Dijital & Kurumsal',
        image: '/images/photos/diger.jpg',
        quoteTab: 'diger',
        quoteProduct: 'Siber Güvence / Mesleki Sorumluluk',
        summary:
          'Dijital dolandırıcılık ve veri ihlali riskleri ile hekim, avukat, SMMM ve KOBİ’ler için özel sorumluluk, tarım ve nakliyat poliçeleri.',
        highlights: [
          'Çevrim içi dolandırıcılık ve kimlik hırsızlığına karşı koruma',
          'TARSİM tarım, emtia nakliyat ve yat/tekne güvencesi',
          'Mesleki sorumluluk ve KOBİ iş durması teminatları',
        ],
      },
    ],
  },
];

export const QUOTE_TAB_OPTIONS = [
  { id: 'kasko', label: 'Kasko', categoryId: 'arac' },
  { id: 'trafik', label: 'Trafik', categoryId: 'arac' },
  { id: 'saglik', label: 'Sağlık', categoryId: 'saglik' },
  { id: 'konut', label: 'Konut & DASK', categoryId: 'konut' },
  { id: 'bes', label: 'BES (%20)', categoryId: 'bes' },
  { id: 'hayat', label: 'Hayat', categoryId: 'hayat' },
  { id: 'seyahat', label: 'Seyahat', categoryId: 'seyahat' },
  { id: 'evcil_hayvan', label: 'Evcil Hayvan', categoryId: 'evcil_hayvan' },
  { id: 'diger', label: 'Diğer', categoryId: 'diger' },
];

export function getCategoryById(categoryId) {
  return ALLIANZ_CATEGORIES.find((cat) => cat.id === categoryId) || ALLIANZ_CATEGORIES[1];
}

export function getCategoryByQuoteTab(tabId) {
  const opt = QUOTE_TAB_OPTIONS.find((t) => t.id === tabId);
  return getCategoryById(opt?.categoryId || 'arac');
}
