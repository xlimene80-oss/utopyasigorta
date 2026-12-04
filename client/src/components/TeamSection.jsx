import React from 'react';
import { ShieldCheck, Award, Users } from 'lucide-react';
import { useSiteSettings } from '../context/SiteSettingsContext';

/**
 * Acente Yöneticisi / Ekibimiz Bölümü
 * KRİTİK KURAL: Yönetici panelinden fotoğraf (teamPhotoUrl) yüklenene kadar ön yüzde TAMAMEN GİZLİ kalır.
 */
export default function TeamSection() {
  const { settings } = useSiteSettings();
  const teamPhotoUrl = (settings.teamPhotoUrl || '').trim();

  if (!teamPhotoUrl) {
    return null;
  }

  const teamTitle = (settings.teamTitle || '').trim() || 'Acente Yöneticisi ve Ekibimiz';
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
          {/* Uploaded Team / Manager Photo with Official Allianz #003781 Blue Frame */}
          <div className="lg:col-span-5">
            <div className="allianz-photo-frame rounded-2xl overflow-hidden">
              <img
                src={teamPhotoUrl}
                alt={teamTitle}
                className="w-full aspect-[4/3] object-cover rounded-xl"
              />
            </div>
          </div>

          {/* Info & Optional Licensed SEGEM Staff */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-primary-light border border-[#003781]/20 text-xs font-semibold text-[#003781]">
              <Users className="w-3.5 h-3.5 text-[#007AB3]" />
              <span>Acente Ekibimiz</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#003781] tracking-tight">
              {teamTitle}
            </h2>

            {teamDescription && (
              <p className="text-sm sm:text-base text-[#414141] leading-relaxed whitespace-pre-line">
                {teamDescription}
              </p>
            )}

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F4F7FA] border border-border-subtle text-xs font-semibold text-[#003781]">
              <ShieldCheck className="w-4 h-4 text-[#007AB3]" />
              <span>{settings.agencyTitle || 'Ütopya Sigorta - Allianz Yetkili Acentesi'}</span>
            </div>

            {segemStaff.length > 0 && (
              <div className="pt-3 space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#5F6670] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#007AB3]" />
                  <span>SEGEM Yetkili Teknik Personellerimiz</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {segemStaff.map((person) => (
                    <div
                      key={person.id || person.fullName}
                      className="p-3.5 rounded-xl bg-[#F4F7FA] border border-border-subtle space-y-0.5"
                    >
                      <p className="text-sm font-bold text-[#003781]">{person.fullName}</p>
                      {person.role && <p className="text-xs text-[#414141]">{person.role}</p>}
                      {person.segemNo && (
                        <p className="text-[11px] font-mono text-[#007AB3] font-semibold">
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
