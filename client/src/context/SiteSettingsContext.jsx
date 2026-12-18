import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { siteConfig } from '../config/site';

export const DEFAULT_CLIENT_SETTINGS = {
  agencyTitle: siteConfig.agency.title,
  legalName: siteConfig.agency.legalName,
  advisorName: siteConfig.agency.advisorName,
  advisorRole: siteConfig.agency.advisorRole,
  tagline: siteConfig.agency.tagline,
  subTagline: siteConfig.agency.subTagline,
  phone: siteConfig.contact.phone,
  whatsapp: siteConfig.contact.whatsapp,
  email: siteConfig.contact.email,
  address: siteConfig.contact.address,
  city: siteConfig.contact.city,
  district: siteConfig.contact.district,
  mapsUrl: siteConfig.contact.mapsUrl,
  instagramUrl: siteConfig.social.instagram,
  workingHoursWeekday: siteConfig.workingHours.weekday,
  workingHoursSunday: siteConfig.workingHours.sunday,
  workingHoursEmergency: siteConfig.workingHours.emergency,
  seddkLevhaNo: siteConfig.credentials.tobbLevhaNo,
  saikStatus: 'TOBB Sigorta Acenteleri Levhasına Kayıtlı Yetkili Acente',
  mersisNo: '',
  ticaretSicilNo: '',
  vergiDairesi: '',
  kep: '',
  agencyPartnerCode: '',
  segemStaff: [],
  customLogoUrl: '',
  teamPhotoUrl: '',
  teamTitle: 'Volkan Özkanlı — Finansal Danışman & BES Uzman Fon Yöneticisi',
  teamDescription: '',
  kvkkVersion: siteConfig.legalMetadata.kvkkVersion,
  kvkkEffectiveDate: '',
};

const SiteSettingsContext = createContext({
  settings: DEFAULT_CLIENT_SETTINGS,
  loading: false,
  refreshSettings: async () => {},
  setSettingsDirectly: () => {},
});

export function normalizeTelHref(phone) {
  if (!phone || typeof phone !== 'string') return '';
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('90') && digits.length >= 12) return `+${digits}`;
  if (digits.startsWith('0') && digits.length >= 11) return `+9${digits}`;
  if (digits.length === 10) return `+90${digits}`;
  return `+${digits}`;
}

export function normalizeWhatsAppDigits(raw) {
  if (!raw || typeof raw !== 'string') return '';
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('90') && digits.length >= 12) return digits;
  if (digits.startsWith('0') && digits.length >= 11) return `9${digits}`;
  if (digits.length === 10) return `90${digits}`;
  return digits;
}

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_CLIENT_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshSettings = useCallback(async () => {
    try {
      const res = await fetch('/api/settings', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.settings) {
          setSettings({
            ...DEFAULT_CLIENT_SETTINGS,
            ...data.settings,
            segemStaff: Array.isArray(data.settings.segemStaff) ? data.settings.segemStaff : [],
          });
        }
      }
    } catch {
      // Fallback to verified siteConfig defaults
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  const setSettingsDirectly = useCallback((next) => {
    if (!next) return;
    setSettings({
      ...DEFAULT_CLIENT_SETTINGS,
      ...next,
      segemStaff: Array.isArray(next.segemStaff) ? next.segemStaff : [],
    });
  }, []);

  return (
    <SiteSettingsContext.Provider
      value={{ settings, loading, refreshSettings, setSettingsDirectly }}
    >
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
