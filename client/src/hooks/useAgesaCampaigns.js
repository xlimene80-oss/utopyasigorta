import { useState, useEffect } from 'react';

export const FALLBACK_AGESA_CAMPAIGNS = [
  {
    id: 'agesa-fallback-1',
    tag: 'BES Kampanyası',
    title: 'BES Planınıza Toplu Ödeme Yapın, Hediye Kazanma Şansını Yakalayın!',
    description:
      'Mevcut veya yeni AgeSA Bireysel Emeklilik (BES) sözleşmenize toplu ek katkı payı ödemesi yaparak %20 devlet katkınızı artırın ve güncel kampanya ayrıcalıklarından yararlanın.',
    image: '/images/photos/bes.jpg',
    url: 'https://www.agesa.com.tr/kampanyalar',
    badge: 'Güncel Fırsat',
    color: '#FF5A36',
    productTab: 'bes',
  },
  {
    id: 'agesa-fallback-2',
    tag: '18 Yaş Altı BES',
    title: '18 Yaş Altı Çocuklarınız BES ile Güvence Altında!',
    description:
      'Çocuğunuzun eğitim ve gelecek hedefleri için bugünden %20 devlet katkılı AgeSA Çocuk BES hesabı başlatın, uzman fon yönetimiyle birikimini güvenle büyütün.',
    image: '/images/photos/cocuk-bes.jpg',
    url: 'https://www.agesa.com.tr/kampanyalar',
    badge: 'Geleceğe Yatırım',
    color: '#00A8B5',
    productTab: 'cocuk_bes',
  },
  {
    id: 'agesa-fallback-3',
    tag: 'Vergi Avantajı',
    title: 'Hayata Yatırım Sigortası ile Vergi Avantajı ve Güvence',
    description:
      'Hem kendinizin hem de sevdiklerinizin yaşam standardını koruma altına alın, ödediğiniz primlerde gelir vergisi matrah indirimi avantajından faydalanın.',
    image: '/images/photos/hayat.jpg',
    url: 'https://www.agesa.com.tr/kampanyalar',
    badge: 'Hayat Güvencesi',
    color: '#0B1F41',
    productTab: 'hayat',
  },
  {
    id: 'agesa-fallback-4',
    tag: 'Sağlık Çözümleri',
    title: 'Tamamlayıcı Sağlık Sigortası ile Özel Hastanelerde Fark Ücreti Ödemeyin',
    description:
      'SGK güvencenizi AgeSA Tamamlayıcı Sağlık Sigortası (TSS) ile tamamlayın; geniş anlaşmalı özel hastane ağında muayene ve tedavilerde fark ücreti ödemeden hizmet alın.',
    image: '/images/photos/saglik.jpg',
    url: 'https://www.agesa.com.tr/kampanyalar',
    badge: 'Sağlık Avantajı',
    color: '#008C97',
    productTab: 'saglik',
  },
];

let sharedCache = null;
let sharedFetchPromise = null;

export function useAgesaCampaigns() {
  const [campaigns, setCampaigns] = useState(sharedCache?.campaigns || FALLBACK_AGESA_CAMPAIGNS);
  const [source, setSource] = useState(sharedCache?.source || 'fallback');
  const [loading, setLoading] = useState(!sharedCache);

  useEffect(() => {
    let active = true;

    if (sharedCache) {
      setCampaigns(sharedCache.campaigns);
      setSource(sharedCache.source);
      setLoading(false);
      return undefined;
    }

    if (!sharedFetchPromise) {
      sharedFetchPromise = fetch('/api/agesa-campaigns')
        .then((res) => {
          if (!res.ok) throw new Error('Campaign API error');
          return res.json();
        })
        .then((data) => {
          const list =
            Array.isArray(data?.campaigns) && data.campaigns.length > 0
              ? data.campaigns
              : FALLBACK_AGESA_CAMPAIGNS;
          sharedCache = {
            campaigns: list,
            source: data?.source || 'fallback',
          };
          return sharedCache;
        })
        .catch(() => {
          sharedCache = {
            campaigns: FALLBACK_AGESA_CAMPAIGNS,
            source: 'fallback',
          };
          return sharedCache;
        });
    }

    sharedFetchPromise.then((result) => {
      if (!active) return;
      setCampaigns(result.campaigns);
      setSource(result.source);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  return { campaigns, source, loading };
}
