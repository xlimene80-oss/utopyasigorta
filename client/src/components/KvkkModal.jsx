import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText, Building2, Mail, Phone, MapPin, Printer } from 'lucide-react';
import Button from './ui/Button';
import { siteConfig } from '../config/site';

export default function KvkkModal({ isOpen, onClose }) {
  const meta = siteConfig.legalMetadata || {};
  const contact = siteConfig.contact || {};

  const hasSicil = Boolean(meta.ticaretSicilNo);
  const hasMersis = Boolean(meta.mersisNo);
  const hasVergi = Boolean(meta.vergiDairesi);
  const showRegistryLine = hasSicil || hasMersis || hasVergi;
  const hasKep = Boolean(meta.kep);
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 bg-dark/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-surface-white rounded-3xl border border-border-subtle shadow-warm-xl overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-surface-soft border-b border-border-subtle p-5 sm:p-6 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-brand-primary-light border border-brand-primary/20 flex items-center justify-center text-brand-primary shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary-light px-2.5 py-0.5 rounded-full inline-block mb-1">
                Yasal Bilgilendirme
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-dark leading-tight">
                Kişisel Verilerin İşlenmesine İlişkin Aydınlatma Metni
              </h3>
              <p className="text-xs text-dark-muted mt-0.5">
                ÜTOPYA SİGORTA ARACILIK HİZMETLERİ LTD. ŞTİ. • 6698 Sayılı KVKK m.10 Uyarınca
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:flex items-center gap-1.5 p-2 rounded-xl text-dark-muted hover:text-brand-primary hover:bg-surface-white transition-colors cursor-pointer text-xs font-semibold"
              title="Yazdır"
            >
              <Printer className="w-4 h-4" />
              <span>Yazdır</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-dark-muted hover:text-dark hover:bg-surface-white transition-colors cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-xs sm:text-sm text-dark-muted leading-relaxed font-normal selection:bg-brand-primary-light selection:text-brand-primary">
          {/* Introduction Box */}
          <div className="p-3.5 rounded-2xl bg-cream border border-border-subtle text-dark text-xs sm:text-sm font-medium leading-relaxed">
            6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") m.10 uyarınca, sigorta teklif ve aracılık süreçlerimizde kişisel verilerinizin işlenmesine, aktarılmasına ve haklarınıza ilişkin bilgilendirme aşağıda sunulmuştur.
          </div>

          {/* Section 1 */}
          <section className="space-y-2">
            <h4 className="font-serif font-bold text-dark text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs flex items-center justify-center font-bold">
                1
              </span>
              Veri Sorumlusu
            </h4>
            <div className="bg-surface-soft/60 p-3.5 rounded-xl border border-border-subtle/80 space-y-1.5 text-xs text-dark">
              <p><strong>Ünvan:</strong> {meta.companyTitle || 'ÜTOPYA SİGORTA ARACILIK HİZMETLERİ LTD. ŞTİ.'}</p>
              <p><strong>Adres:</strong> {contact.address || 'Mücahitler Mah. 52083. Sokak, Yasem İş Merkezi No:42 D:219, Şehitkamil / Gaziantep'}</p>
              {showRegistryLine && (
                <p>
                  {hasSicil && <span><strong>Ticaret Sicil No:</strong> {meta.ticaretSicilNo} &nbsp;|&nbsp; </span>}
                  {hasMersis && <span><strong>MERSİS No:</strong> {meta.mersisNo} &nbsp;|&nbsp; </span>}
                  {hasVergi && <span><strong>Vergi Dairesi / No:</strong> {meta.vergiDairesi}</span>}
                </p>
              )}
              <p>
                <strong>E-posta:</strong> <a href={`mailto:${contact.email || 'info@utopyasigorta.com'}`} className="text-brand-primary hover:underline">{contact.email || 'info@utopyasigorta.com'}</a>
                {hasKep && <span> &nbsp;|&nbsp; <strong>KEP:</strong> {meta.kep}</span>}
                &nbsp;|&nbsp; <strong>Telefon:</strong> <a href={`tel:${contact.phoneRaw || '05326813741'}`} className="text-brand-primary hover:underline">{contact.phone || '0532 681 37 41'}</a>
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-2">
            <h4 className="font-serif font-bold text-dark text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs flex items-center justify-center font-bold">
                2
              </span>
              İşlenen Kişisel Veriler
            </h4>
            <ul className="list-disc list-inside space-y-1 pl-1 marker:text-brand-primary">
              <li><strong>Kimlik:</strong> Ad, soyad (teklif türüne göre T.C. kimlik numarası).</li>
              <li><strong>İletişim:</strong> Telefon numarası, e-posta adresi.</li>
              <li><strong>Müşteri İşlem:</strong> Talep/mesaj içeriği, ürün tercihi, talep tarihi ve referans takip numarası.</li>
              <li><strong>Araç / Sigorta Bilgisi:</strong> Plaka, ruhsat belge seri no, teklif hazırlığı için ilettiğiniz diğer poliçe bilgileri.</li>
              <li><strong>İşlem Güvenliği:</strong> IP adresi, tarayıcı ve cihaz bilgisi, log kayıtları, çerez (cookie) verileri.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-2">
            <h4 className="font-serif font-bold text-dark text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs flex items-center justify-center font-bold">
                3
              </span>
              İşleme Amaçları
            </h4>
            <ul className="list-disc list-inside space-y-1 pl-1 marker:text-brand-primary">
              <li>Sigorta teklif taleplerinizin alınması, değerlendirilmesi ve sigorta şirketlerine iletilmesi,</li>
              <li>Poliçe düzenleme, yenileme, zeyil ve hasar süreçlerinde aracılık hizmetinin yürütülmesi,</li>
              <li>Sizinle iletişime geçilmesi, talep, öneri ve şikâyetlerinizin yanıtlanması,</li>
              <li>Mevzuattan doğan yasal yükümlülüklerin yerine getirilmesi, yetkili kurumlara bilgi verilmesi,</li>
              <li>Bilgi güvenliğinin sağlanması ve internet sitesinin teknik işleyişinin sürdürülmesi,</li>
              <li>Açık rızanız bulunması halinde: kampanya, duyuru ve ticari elektronik ileti gönderilmesi.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-2">
            <h4 className="font-serif font-bold text-dark text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs flex items-center justify-center font-bold">
                4
              </span>
              Hukuki Sebepler
            </h4>
            <p>
              Kişisel verileriniz KVKK m.5/2-c (sözleşmenin kurulması veya ifası için gerekli olması: teklif ve poliçe süreçleri), m.5/2-ç (hukuki yükümlülüğün yerine getirilmesi), m.5/2-e (bir hakkın tesisi, kullanılması veya korunması), m.5/2-f (meşru menfaat: iletişim ve bilgi güvenliğinin tesisi) ve pazarlama faaliyetleri ile zorunlu olmayan çerezler için m.5/1 (açık rıza) hukuki sebeplerine dayalı olarak işlenmektedir.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-2">
            <h4 className="font-serif font-bold text-dark text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs flex items-center justify-center font-bold">
                5
              </span>
              Verilerin Aktarılması
            </h4>
            <p>
              Kişisel verileriniz, yukarıdaki amaçlarla sınırlı olarak: teklif ve poliçe taleplerinizin iletildiği sigorta şirketlerine (ör. Allianz Sigorta A.Ş.), Sigorta Bilgi ve Gözetim Merkezi'ne, SEDDK dahil yetkili kamu kurum ve kuruluşlarına ve yargı mercilerine, bilgi teknolojileri, barındırma ve e-posta hizmeti aldığımız tedarikçilere aktarılabilir.
            </p>
            <p className="text-xs italic bg-cream/70 p-2.5 rounded-xl border border-border-subtle">
              Barındırma ve altyapı hizmeti sağlayıcımızın sunucuları yurt dışında bulunabilir; bu durumda aktarım KVKK m.9 şartlarına uygun olarak yapılır. [TODO: sağlayıcı ve sunucu konumu doğrulanacak]
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-2">
            <h4 className="font-serif font-bold text-dark text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs flex items-center justify-center font-bold">
                6
              </span>
              Toplama Yöntemi
            </h4>
            <p>
              Verileriniz internet sitemizdeki teklif formları ve danışman iletişim formu, telefon, WhatsApp, e-posta ve ofisimizdeki yüz yüze görüşmeler aracılığıyla otomatik ve kısmen otomatik yöntemlerle toplanır.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-2">
            <h4 className="font-serif font-bold text-dark text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs flex items-center justify-center font-bold">
                7
              </span>
              Saklama Süresi
            </h4>
            <p>
              Verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen saklama süreleri boyunca saklanır; sürenin sonunda mevzuata uygun olarak silinir, yok edilir veya anonim hale getirilir. [TODO: saklama ve imha politikasına göre süreler girilecek]
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-2">
            <h4 className="font-serif font-bold text-dark text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs flex items-center justify-center font-bold">
                8
              </span>
              KVKK m.11 Kapsamındaki Haklarınız
            </h4>
            <p>
              Veri sorumlusu olarak acentemize başvurarak her zaman şu haklarınızı kullanabilirsiniz:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-1 marker:text-brand-primary text-xs sm:text-sm">
              <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
              <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
              <li>İşleme amacını ve bunların amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
              <li>Yurt içinde veya yurt dışında kişisel verilerin aktarıldığı üçüncü kişileri bilme,</li>
              <li>Eksik veya yanlış işlenmiş olması hâlinde bunların düzeltilmesini isteme,</li>
              <li>KVKK m.7 şartlarında kişisel verilerin silinmesini veya yok edilmesini isteme,</li>
              <li>Düzeltme ve silme işlemlerinin verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
              <li>Münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
              <li>Kanuna aykırı olarak işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme.</li>
            </ul>
          </section>

          {/* Section 9 */}
          <section className="space-y-2">
            <h4 className="font-serif font-bold text-dark text-sm sm:text-base flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-surface-soft border border-border-subtle text-brand-primary text-xs flex items-center justify-center font-bold">
                9
              </span>
              Başvuru Yöntemi
            </h4>
            <p>
              Başvurularınızı kimliğinizi tespit edici belgelerle birlikte yazılı olarak <strong>Mücahitler Mah. 52083. Sokak, Yasem İş Merkezi No:42 D:219, Şehitkamil / Gaziantep</strong> adresimize elden teslim edebilir, KEP adresimize veya sistemimizde kayıtlı e-posta adresinizden <a href="mailto:info@utopyasigorta.com" className="text-brand-primary font-semibold hover:underline">info@utopyasigorta.com</a> adresine iletebilirsiniz. Başvurularınız en geç 30 gün içinde ücretsiz sonuçlandırılır; işlemin ayrıca maliyet gerektirmesi halinde Kişisel Verileri Koruma Kurulu tarifesindeki ücret talep edilebilir.
            </p>
          </section>

          {/* Footer Metadata */}
          <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 text-[11px] text-dark-muted font-medium">
            <span>Sürüm: 1.0</span>
            <span>Yürürlük tarihi: [TODO]</span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-surface-soft border-t border-border-subtle flex items-center justify-between gap-4 shrink-0">
          <span className="text-xs text-dark-muted hidden sm:inline">
            Ütopya Sigorta • Güvenli ve Şeffaf Acentelik
          </span>
          <Button
            variant="primary"
            size="sm"
            onClick={onClose}
            className="ml-auto font-semibold px-6"
          >
            Anladım, Kapat
          </Button>
        </div>
      </div>
    </div>
  );
}
