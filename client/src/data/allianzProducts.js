import {
  UserCheck,
  Car,
  Stethoscope,
  Home,
  HeartPulse,
  Plane,
  PawPrint,
  Signpost,
} from 'lucide-react';

/**
 * Allianz Türkiye ürün yapısı (8 ana kategori + alt ürünler ve teminat içerikleri)
 * Ütopya Sigorta — Allianz Sigorta Yetkili Acentesi için tek merkezi veri kaynağı.
 */
export const ALLIANZ_CATEGORIES = [
  {
    id: 'bes',
    name: 'Bireysel Emeklilik',
    shortName: 'BES',
    icon: UserCheck,
    quoteTab: 'bes',
    tagline: '%30 devlet katkısıyla geleceğinizi ve çocuklarınızın yarınlarını bugünden planlayın.',
    products: [
      {
        id: 'kisiye-ozel-bes',
        title: 'Kişiye Özel Bireysel Emeklilik Planı',
        badge: '%30 Devlet Katkısı',
        quoteProduct: 'Kişiye Özel BES',
        summary:
          'Bütçenize ve emeklilik hedeflerinize göre katkı payınızı özgürce belirleyebileceğiniz, uzman fon yönetimiyle birikimlerinizi büyüten bireysel emeklilik planı.',
        highlights: [
          'Yatırdığınız her katkı payına %30 devlet katkısı avantajı',
          'Allianz uzman fon danışmanlığı ve yılda 12 kez fon değişikliği hakkı',
          'Ödemelere ara verme ve katkı payını dilediğiniz zaman güncelleme esnekliği',
        ],
      },
      {
        id: 'cocugumla-buyuyen-bes',
        title: 'Çocuğumla Büyüyen Bireysel Emeklilik',
        badge: '18 Yaş Altı BES',
        quoteProduct: 'Çocuğum İçin BES',
        summary:
          '0–18 yaş arasındaki çocuklarınız için bugünden düzenli birikim yapın; eğitim, kariyer ve yetişkinlik hayatlarına güçlü bir başlangıç armağan edin.',
        highlights: [
          '18 yaş altı tüm çocuklar için ayrı %30 devlet katkısı hakkı',
          'Doğum günleri ve özel günlerde ek katkı payı ekleme imkânı',
          'Allianz fon portföyleriyle enflasyona karşı uzun vadeli koruma',
        ],
      },
      {
        id: 'oks-yurtdisi-bes',
        title: 'Otomatik Katılım (OKS) & Yurt Dışı BES',
        badge: 'Çalışan & Yurt Dışı',
        quoteProduct: 'OKS / Yurt Dışı BES',
        summary:
          'Çalışanlara özel Otomatik Katılım Sistemi yönetimi ile yurt dışında yaşayan Türk vatandaşlarına yönelik avantajlı bireysel emeklilik çözümleri.',
        highlights: [
          'OKS çalışanları için ek devlet katkısı ve başlangıç avantajları',
          'Yurt dışında yaşayan vatandaşlar için Türkiye’de güvenli emeklilik birikimi',
          'Dijital takip ve acente danışmanlığı ile şeffaf fon performansı',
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
    tagline: 'Kasko, Zorunlu Trafik, İMM ve Elektrikli Araç çözümleriyle her kilometrede tam güvence.',
    products: [
      {
        id: 'kasko',
        title: 'Allianz Kasko (Mini, Eko & Kapsamlı Paket)',
        badge: 'En Çok Tercih Edilen',
        image: '/images/products/kasko.svg',
        quoteTab: 'kasko',
        quoteProduct: 'Allianz Kasko',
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
        image: '/images/products/trafik.svg',
        quoteTab: 'trafik',
        quoteProduct: 'Trafik + İMM Sigortası',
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
        title: 'Elektrikli Araç & Motosiklet Kasko Sigortası',
        badge: 'Yeni Nesil Koruma',
        image: '/images/products/imm.svg',
        quoteTab: 'kasko',
        quoteProduct: 'Elektrikli Araç / Motosiklet Kasko',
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
    tagline: 'Tamamlayıcı Sağlık (TSS), Modüler ÖSS, Dijital Doktorum ve Kritik Hastalık çözümleri.',
    products: [
      {
        id: 'tss',
        title: 'Tamamlayıcı Sağlık Sigortası (TSS)',
        badge: 'Ekonomik & Kapsamlı',
        image: '/images/products/tss.svg',
        quoteProduct: 'Tamamlayıcı Sağlık (TSS)',
        summary:
          'SGK güvencenizi Allianz ile tamamlayın; anlaşmalı özel hastanelerde sadece yasal SGK katılım payını ödeyerek yüksek standartlı muayene ve tedavi hizmeti alın.',
        highlights: [
          'Yatarak tedavilerde %100 limitsiz ameliyat, yoğun bakım ve oda teminatı',
          'Yılda 10 adede kadar ayakta muayene, tahlil, röntgen ve fizik tedavi',
          'Gaziantep ve Türkiye genelinde geniş anlaşmalı özel hastane ağı',
        ],
      },
      {
        id: 'oss-moduler',
        title: 'Modüler & Özel Sağlık Sigortası (ÖSS)',
        badge: 'Prestijli Sağlık Ağı',
        image: '/images/products/oss.svg',
        quoteProduct: 'Modüler / Özel Sağlık (ÖSS)',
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
        image: '/images/products/ferdi.svg',
        quoteProduct: 'Yabancı / Kritik Hastalık / Dijital Doktorum',
        summary:
          'Online uzman doktor görüşmesi sunan Dijital Doktorum, ikamet izni için geçerli Yabancı Sağlık ve kanser gibi risklere karşı Yarınlara Umut Kritik Hastalık sigortaları.',
        highlights: [
          'Dijital Doktorum ile evden çıkmadan uzman hekimlerle görüntülü görüşme',
          'Göç İdaresi ikamet izni mevzuatına %100 uyumlu Yabancı Sağlık Poliçesi',
          'Yarınlara Umut ile kritik hastalık tanısında nakdi tazminat ve destek',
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
    tagline: 'DASK, Yuvam Konut, Kiracı Sigortası ve İş Yerim paketleriyle emeğinizi koruyun.',
    products: [
      {
        id: 'dask',
        title: 'Zorunlu Deprem Sigortası (DASK)',
        badge: 'Yasal Zorunluluk',
        image: '/images/products/dask.svg',
        quoteProduct: 'DASK Zorunlu Deprem',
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
        title: 'Allianz Yuvam, Güvenli Evim & Kiracı Sigortası',
        badge: 'Ev & Eşya Huzuru',
        image: '/images/products/konut.svg',
        quoteProduct: 'Yuvam Konut / Kiracı Sigortası',
        summary:
          'Ev sahipleri ve kiracılar için yangın, hırsızlık, dahili su baskını, cam kırılması ve elektronik cihaz arızalarına karşı kapsamlı konut güvencesi.',
        highlights: [
          'Bina + eşya güvencesi veya kiracılara özel yalnızca eşya & komşuluk sorumluluğu',
          'Ücretsiz çilingir, camcı, tesisatçı, kombi ve klima bakım asistans hizmetleri',
          'Deprem sonrası DASK limitini aşan bina ve eşya hasarları için ek deprem teminatı',
        ],
      },
      {
        id: 'isyerim-site',
        title: 'İş Yerim, KOBİ & Site Ortak Alan Sigortası',
        badge: 'Ticari Güvence',
        image: '/images/products/isyeri.svg',
        quoteProduct: 'İş Yerim / Site Sigortası',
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
    tagline: 'Yaşamaya Değer, Geri Ödeyen ve Yıllık Hayat sigortalarıyla sevdiklerinizin geleceğini koruyun.',
    products: [
      {
        id: 'yasamaya-deger',
        title: 'Yaşamaya Değer Sigortası (TL / USD)',
        badge: 'Birikim + Güvence',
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
    tagline: 'Yurt dışı Schengen vize uyumlu ve yurt içi seyahatlerde acil sağlık & bagaj güvencesi.',
    products: [
      {
        id: 'yurtdisi-seyahat',
        title: 'Yurt Dışı & Schengen Seyahat Sağlık Sigortası',
        badge: 'Vize Uyumlu (30.000 €)',
        quoteProduct: 'Yurt Dışı Seyahat Sağlık',
        summary:
          'Avrupa (Schengen) ve tüm dünya seyahatlerinizde konsolosluk vize şartlarına tam uyumlu, ani hastalık, kaza ve seyahat aksaklıklarına karşı 7/24 destek.',
        highlights: [
          '30.000 Euro ve üzeri teminatlı, tüm konsolosluklarca geçerli ıslak/e-imzalı poliçe',
          'Acil tıbbi tedavi, hastane yatışı, tıbbi nakil ve ilaç giderleri',
          'Bagaj kaybı/gecikmesi, uçuş iptali ve 7/24 Türkçe uluslararası asistans',
        ],
      },
      {
        id: 'yurtici-seyahat',
        title: 'Yurt İçi & Eğitim Seyahat Sigortası',
        badge: 'Tatil & Öğrenci',
        quoteProduct: 'Yurt İçi / Öğrenci Seyahat',
        summary:
          'Yurt içi tatil, iş gezisi veya yurt dışı dil okulu / Erasmus eğitim programları için sürenize özel hazırlanan esnek seyahat koruma poliçeleri.',
        highlights: [
          'Yurt içi seyahatlerde kaza, acil sağlık ve konaklama iptali güvencesi',
          'Yurt dışında eğitim gören öğrenciler için uzun süreli ekonomik tarife',
          'Dakikalar içinde WhatsApp veya e-posta ile anında poliçe teslimi',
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
    tagline: 'Sevimli Dostum / Patili Dostum ile kedi ve köpeğinizin veteriner masrafları güvende.',
    products: [
      {
        id: 'patili-dostum',
        title: 'Sevimli Dostum (Kedi & Köpek Sağlık Sigortası)',
        badge: 'Tüm Veterinerlerde Geçerli',
        quoteProduct: 'Evcil Hayvan Sigortası',
        summary:
          'Mini, Midi, Maxi ve Premium paket seçenekleriyle patili dostlarınızın hastalık, kaza, ameliyat ve acil veteriner masraflarını Türkiye’deki tüm kliniklerde güvenceye alın.',
        highlights: [
          'Anlaşmalı kurum zorunluluğu yok — dilediğiniz veteriner kliniğinde geçerli',
          'Ayakta tedavi (muayene, tahlil, röntgen) ve yatarak ameliyat/klinik giderleri',
          'Seçili paketlerde aşı teminatı, 3. şahıs sorumluluk ve Ömür Boyu Yenileme fırsatı',
        ],
      },
      {
        id: 'pet-acil-asistans',
        title: 'Evcil Hayvan Acil Kaza & Pet Asistans Paketi',
        badge: 'Ekonomik Koruma',
        quoteProduct: 'Evcil Hayvan Acil Paket',
        summary:
          'Kedi ve köpeğinizin trafik kazası, yüksekten düşme, zehirlenme, yabancı cisim yutma gibi ani acil durumlarında hızlı ve ekonomik koruma sağlar.',
        highlights: [
          'Acil müdahale, cerrahi operasyon ve yoğun bakım masraflarında güçlü limitler',
          'Kayıp ilanı desteği ve danışmanlık içeren pet asistans hizmetleri',
          'Mikroçipli 6 ay – 10 yaş arası tüm kedi ve köpekler için hızlı poliçeleştirme',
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
    tagline: 'Ferdi Kaza, Siber Güvence, Tarım, Tekne, Nakliyat ve Sorumluluk sigortaları.',
    products: [
      {
        id: 'ferdi-kaza',
        title: 'Ferdi Kaza & Kişisel Güvence Sigortası',
        badge: 'Aile Kalkanı',
        image: '/images/products/ferdi.svg',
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
        title: 'Siber Güvence Sigortası',
        badge: 'Dijital Koruma',
        quoteProduct: 'Siber Güvence Sigortası',
        summary:
          'İnternet alışverişi, banka kartı dolandırıcılığı, kimlik hırsızlığı ve fidye yazılımı gibi dijital çağın risklerine karşı bireysel ve kurumsal siber koruma.',
        highlights: [
          'Çevrim içi dolandırıcılık ve yetkisiz kart/hesap kullanımına karşı güvence',
          'Kimlik hırsızlığı durumunda hukuki danışmanlık ve itibar kurtarma desteği',
          'KOBİ’ler için veri ihlali, sistem kurtarma ve iş durması teminatları',
        ],
      },
      {
        id: 'tarim-nakliyat-sorumluluk',
        title: 'Tarım, Nakliyat, Tekne & Mesleki Sorumluluk',
        badge: 'Özel Branşlar',
        quoteProduct: 'Tarım / Nakliyat / Sorumluluk',
        summary:
          'TARSİM destekli tarım sigortaları, emtia nakliyat, yat/tekne güvencesi, mühendislik ve doktor/mali müşavir/avukatlara özel mesleki sorumluluk poliçeleri.',
        highlights: [
          'Bitkisel ürün, sera, büyükbaş/küçükbaş hayvan için devlet destekli tarım sigortası',
          'Yurt içi ve uluslararası taşımacılık için kapsamlı emtia nakliyat teminatı',
          'Hekim, avukat, SMMM ve mimarlar için zorunlu/isteğe bağlı mesleki sorumluluk',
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
  { id: 'bes', label: 'BES', categoryId: 'bes' },
  { id: 'hayat', label: 'Hayat', categoryId: 'hayat' },
  { id: 'seyahat', label: 'Seyahat', categoryId: 'seyahat' },
  { id: 'evcil_hayvan', label: 'Evcil Hayvan', categoryId: 'evcil_hayvan' },
  { id: 'diger', label: 'Diğer', categoryId: 'diger' },
];

export function getCategoryById(categoryId) {
  return ALLIANZ_CATEGORIES.find((cat) => cat.id === categoryId) || ALLIANZ_CATEGORIES[1];
}
