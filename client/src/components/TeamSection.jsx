import React from 'react';
import { ShieldCheck, Award, Users } from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';

/**
 * Danışman / Ekibimiz Fotoğraf Bölümü
 * Yönetici panelinden fotoğraf (teamPhotoUrl) yüklendiğinde otomatik görünür.
 */
export default function TeamSection() {
  const { settings } = useSiteSettings();
  const teamPhotoUrl = (settings.teamPhotoUrl || '').trim();

  if (!teamPhotoUrl) {
    return null;
  }

  const teamTitle =
    (settings.teamTitle || '').trim() ||
    'Volkan Özkanlı — Finansal Danışman & BES Uzman Fon Yöneticisi';
  const teamDescription = (settings.teamDescription || '').trim();
  const segemStaff = Array.isArray(settings.segemStaff)
    ? settings.segemStaff.filter((s) => s.fullName || s.segemNo)
    : [];

  return (
    <section
      id="ekibimiz"
      className="py-14 md:py-20 bg-[#FFFFFF] border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="agesa-photo-frame rounded-2xl overflow-hidden">
              <img
                src={teamPhotoUrl}
                alt={teamTitle}
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F7F8] border border-[#00A8B5]/25 text-xs font-bold text-[#008C97]">
              <Users className="w-3.5 h-3.5 text-[#00A8B5]" />
              <span>Uzman Danışmanlık</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0B1F41] tracking-tight">
              {teamTitle}
            </h2>

            {teamDescription && (
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed whitespace-pre-line">
                {teamDescription}
              </p>
            )}

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F8FAFC] border border-border-subtle text-xs font-bold text-[#0B1F41]">
              <ShieldCheck className="w-4 h-4 text-[#00A8B5]" />
              <span>
                {settings.agencyTitle || 'Volkan Özkanlı Sigorta Aracılık Hizmetleri'} — AgeSA
                Yetkili Acentesi
              </span>
            </div>

            {segemStaff.length > 0 && (
              <div className="pt-3 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#00A8B5]" />
                  <span>Yetkili Teknik Kadromuz</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {segemStaff.map((person) => (
                    <div
                      key={person.id || person.fullName}
                      className="p-3.5 rounded-xl bg-[#F8FAFC] border border-border-subtle space-y-0.5"
                    >
                      <p className="text-sm font-bold text-[#0B1F41]">{person.fullName}</p>
                      {person.role && <p className="text-xs text-[#475569]">{person.role}</p>}
                      {person.segemNo && (
                        <p className="text-[11px] font-mono text-[#008C97] font-semibold">
                          SEGEM Belge No: {person.segemNo}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
