import React from 'react';
import { ShieldCheck, ArrowLeft, Printer, FileText, Lock } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function KvkkPage({ onBackToSite }) {
  const meta = siteConfig.legalMetadata || {};
  const contact = siteConfig.contact || {};

  const handlePrint = () => {
    window.print();
  };

  const hasSicil = Boolean(meta.ticaretSicilNo);
  const hasMersis = Boolean(meta.mersisNo);
  const hasVergi = Boolean(meta.vergiDairesi);
  const showRegistryLine = hasSicil || hasMersis || hasVergi;

  const hasKep = Boolean(meta.kep);
  const hasEffectiveDate = Boolean(meta.kvkkEffectiveDate);

  return (
    <div className="min-h-screen bg-cream text-dark py-8 px-4 sm:px-6 lg:px-8 selection:bg-brand-primary-light selection:text-brand-primary">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Navigation / Top Bar */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-border-subtle">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-surface-white border border-border-subtle text-xs sm:text-sm font-semibold text-dark hover:text-brand-primary hover:border-brand-primary/40 shadow-warm-xs transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-brand-primary" />
            <span>Ana Sayfaya Dön</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-white border border-border-subtle text-xs sm:text-sm font-semibold text-dark-muted hover:text-brand-primary shadow-warm-xs transition-colors cursor-pointer"
              title="Yazdır veya PDF Kaydet"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Yazdır</span>
            </button>
          </div>
        </div>

        {/* Main Document Card */}
        <article className="bg-surface-white rounded-3xl border border-border-subtle shadow-warm-md p-6 sm:p-10 md:p-12 space-y-8">
          {/* Document Header */}
          <header className="border-b border-border-subtle pb-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary-light text-brand-primary text-xs font-semibold border border-brand-primary/20">
              <ShieldCheck className="w-4 h-4" />
              <span>6698 Sayılı KVKK Uyarınca Resmi Bilgilendirme</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-dark tracking-tight leading-tight">
              {meta.companyTitle || 'ÜTOPYA SİGORTA ARACILIK HİZMETLERİ LTD. ŞTİ.'}
            </h1>

            <h2 className="font-serif text-lg sm:text-xl font-bold text-brand-primary">
              KİŞİSEL VERİLERİN İŞLENMESİNE İLİŞKİN AYDINLATMA METNİ
            </h2>

            <p className="text-xs sm:text-sm text-dark-muted font-medium pt-1">
              6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") m.10 uyarınca bilgilendirme yapılmaktadır.
            </p>
          </header>

          {/* Document Content Sections */}
          <div className="space-y-8 text-xs sm:text-sm text-dark-muted leading-relaxed font-normal">
            {/* 1. Veri Sorumlusu */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                Veri Sorumlusu
              </h3>
              <div className="bg-surface-soft/60 p-4 rounded-2xl border border-border-subtle/80 space-y-2 text-dark text-xs sm:text-sm">
                <p><strong>Ünvan:</strong> {meta.companyTitle || 'ÜTOPYA SİGORTA ARACILIK HİZMETLERİ LTD. ŞTİ.'}</p>
                <p><strong>Adres:</strong> {contact.address || 'Mücahitler Mah. 52083. Sokak, Yasem İş Merkezi No:42 D:219, Şehitkamil / Gaziantep'}</p>

                {showRegistryLine && (
                  <p className="text-dark-muted">
                    {hasSicil && <span><strong>Ticaret Sicil No:</strong> {meta.ticaretSicilNo} &nbsp;|&nbsp; </span>}
                    {hasMersis && <span><strong>MERSİS No:</strong> {meta.mersisNo} &nbsp;|&nbsp; </span>}
                    {hasVergi && <span><strong>Vergi Dairesi / No:</strong> {meta.vergiDairesi}</span>}
                  </p>
                )}

                <p>
                  <strong>E-posta:</strong>{' '}
                  <a href={`mailto:${contact.email || 'info@utopyasigorta.com'}`} className="text-brand-primary hover:underline font-semibold">
                    {contact.email || 'info@utopyasigorta.com'}
                  </a>
                  {hasKep && <span> &nbsp;|&nbsp; <strong>KEP:</strong> {meta.kep}</span>}
                  <span> &nbsp;|&nbsp; <strong>Telefon:</strong> </span>
                  <a href={`tel:${contact.phoneRaw || '+905326813741'}`} className="text-brand-primary hover:underline font-semibold">
                    {contact.phone || '0532 681 37 41'}
                  </a>
                </p>
              </div>
            </section>

            {/* 2. İşlenen Kişisel Veriler */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  2
                </span>
                İşlenen Kişisel Veriler
              </h3>
              <ul className="list-disc list-inside space-y-1.5 pl-1 marker:text-brand-primary">
                <li><strong>Kimlik:</strong> ad, soyad (teklif türüne göre T.C. kimlik numarası)</li>
                <li><strong>İletişim:</strong> telefon numarası, e-posta</li>
                <li><strong>Müşteri işlem:</strong> talep/mesaj içeriği, ürün tercihi, talep tarihi ve referans no</li>
                <li><strong>Araç/sigorta bilgisi:</strong> plaka, ruhsat belge seri no, teklif için verdiğiniz diğer bilgiler</li>
                <li><strong>İşlem güvenliği:</strong> IP adresi, tarayıcı ve cihaz bilgisi, log kayıtları, çerez verileri</li>
              </ul>
            </section>

            {/* 3. İşleme Amaçları */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                İşleme Amaçları
              </h3>
              <ul className="list-disc list-inside space-y-1.5 pl-1 marker:text-brand-primary">
                <li>Sigorta teklif taleplerinizin alınması, değerlendirilmesi ve sigorta şirketlerine iletilmesi</li>
                <li>Poliçe düzenleme, yenileme, zeyil ve hasar süreçlerinde aracılık hizmetinin yürütülmesi</li>
                <li>Sizinle iletişime geçilmesi, talep, öneri ve şikâyetlerinizin yanıtlanması</li>
                <li>Mevzuattan doğan yükümlülüklerin yerine getirilmesi, yetkili kurumlara bilgi verilmesi</li>
                <li>Bilgi güvenliğinin sağlanması ve internet sitesinin işleyişinin sürdürülmesi</li>
                <li>Açık rızanız varsa: kampanya, duyuru ve ticari elektronik ileti gönderilmesi</li>
              </ul>
            </section>

            {/* 4. Hukuki Sebepler */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  4
                </span>
                Hukuki Sebepler
              </h3>
              <p>
                KVKK m.5/2-c (sözleşmenin kurulması veya ifası için gerekli olması: teklif ve poliçe süreçleri), m.5/2-ç (hukuki yükümlülük), m.5/2-e (hakkın tesisi, kullanılması veya korunması), m.5/2-f (meşru menfaat: iletişim ve bilgi güvenliği) ve pazarlama faaliyetleri ile zorunlu olmayan çerezler için m.5/1 (açık rıza).
              </p>
            </section>

            {/* 5. Verilerin Aktarılması */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  5
                </span>
                Verilerin Aktarılması
              </h3>
              <p>
                Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak: teklif ve poliçe taleplerinizin iletildiği sigorta şirketlerine (ör. Allianz Sigorta A.Ş.), Sigorta Bilgi ve Gözetim Merkezi'ne, SEDDK dahil yetkili kamu kurum ve kuruluşlarına ve yargı mercilerine, bilgi teknolojileri, barındırma ve e-posta hizmeti aldığımız tedarikçilere aktarılabilir.
              </p>
              <p className="bg-cream p-3 rounded-xl border border-border-subtle text-xs">
                Barındırma ve altyapı hizmeti sağlayıcımızın sunucuları yurt dışında bulunabilir; bu durumda aktarım KVKK m.9 şartlarına uygun olarak yapılır.
              </p>
            </section>

            {/* 6. Toplama Yöntemi */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  6
                </span>
                Toplama Yöntemi
              </h3>
              <p>
                Verileriniz internet sitemizdeki teklif formları ve danışman iletişim formu, telefon, WhatsApp, e-posta ve ofisimizdeki yüz yüze görüşmeler aracılığıyla toplanır.
              </p>
            </section>

            {/* 7. Saklama Süresi */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  7
                </span>
                Saklama Süresi
              </h3>
              <p>
                Verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen saklama süreleri boyunca saklanır, sürenin sonunda silinir, yok edilir veya anonim hale getirilir.
              </p>
            </section>

            {/* 8. KVKK m.11 Kapsamındaki Haklarınız */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  8
                </span>
                KVKK m.11 Kapsamındaki Haklarınız
              </h3>
              <p>
                Veri sorumlusuna başvurarak şunları talep edebilirsiniz:
              </p>
              <ul className="list-disc list-inside space-y-1.5 pl-1 marker:text-brand-primary">
                <li>verilerinizin işlenip işlenmediğini öğrenme;</li>
                <li>işlenmişse bilgi isteme;</li>
                <li>işleme amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme;</li>
                <li>yurt içinde veya dışında aktarıldığı üçüncü kişileri bilme;</li>
                <li>eksik veya yanlış işlenmişse düzeltilmesini isteme;</li>
                <li>KVKK m.7 şartlarında silinmesini veya yok edilmesini isteme;</li>
                <li>düzeltme/silme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme;</li>
                <li>münhasıran otomatik sistemlerle analiz sonucu aleyhinize bir sonuç çıkmasına itiraz etme;</li>
                <li>kanuna aykırı işleme nedeniyle zarara uğramanız halinde zararın giderilmesini talep etme.</li>
              </ul>
            </section>

            {/* 9. Başvuru Yöntemi */}
            <section className="space-y-3">
              <h3 className="font-serif text-base sm:text-lg font-bold text-dark flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs font-bold flex items-center justify-center shrink-0">
                  9
                </span>
                Başvuru Yöntemi
              </h3>
              <p>
                Başvurularınızı kimliğinizi tespit edici bilgilerle birlikte yazılı olarak yukarıdaki adrese, KEP adresimize veya sistemimizde kayıtlı e-posta adresinizden <a href={`mailto:${contact.email || 'info@utopyasigorta.com'}`} className="text-brand-primary font-semibold hover:underline">{contact.email || 'info@utopyasigorta.com'}</a> adresine iletebilirsiniz. Başvurularınız en geç 30 gün içinde ücretsiz sonuçlandırılır; işlemin ayrıca maliyet gerektirmesi halinde Kurul tarifesindeki ücret talep edilebilir.
              </p>
            </section>
          </div>

          {/* Footer Metadata */}
          <footer className="pt-6 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3 text-xs text-dark-muted font-medium">
            <span>Sürüm: {meta.kvkkVersion || '1.0'}</span>
            {hasEffectiveDate && <span>Yürürlük tarihi: {meta.kvkkEffectiveDate}</span>}
          </footer>
        </article>

        {/* Bottom Back Button */}
        <div className="text-center pt-2">
          <Button
            variant="subtle"
            size="md"
            icon={ArrowLeft}
            onClick={onBackToSite}
          >
            Ana Sayfaya Dön
          </Button>
        </div>
      </div>
    </div>
  );
}
