/**
 * Global PWA Lifecycle & Install Manager
 * - Captures beforeinstallprompt (including pre-mount inline script capture)
 * - Detects standalone mode (installed), iOS Safari, Android, and Desktop
 * - Manages Service Worker registration & seamless update activation
 */

const listeners = new Set();

let state = {
  deferredPrompt: null,
  isInstalled: false,
  isOffline: typeof navigator !== 'undefined' ? !navigator.onLine : false,
  updateAvailable: false,
  waitingWorker: null,
  isIos: false,
  isAndroid: false,
};

let initialized = false;
let refreshing = false;

function notify() {
  const snapshot = { ...state };
  listeners.forEach((cb) => cb(snapshot));
}

function detectStandalone() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.navigator.standalone === true
  );
}

function detectIos() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isClassicIos = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
  // iPadOS 13+ reports Macintosh with touch points
  const isIpadOs = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
  return isClassicIos || isIpadOs;
}

function detectAndroid() {
  if (typeof navigator === 'undefined') return false;
  return /Android/i.test(navigator.userAgent || '');
}

export function initPwa() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const earlyPrompt = window.__utopyaDeferredPrompt || null;

  state = {
    ...state,
    deferredPrompt: earlyPrompt,
    isInstalled: detectStandalone(),
    isIos: detectIos(),
    isAndroid: detectAndroid(),
    isOffline: !navigator.onLine,
  };

  // Track standalone display mode changes
  const mq = window.matchMedia('(display-mode: standalone)');
  const onDisplayChange = (e) => {
    state = { ...state, isInstalled: e.matches || detectStandalone() };
    notify();
  };
  if (mq.addEventListener) {
    mq.addEventListener('change', onDisplayChange);
  }

  // Capture Chrome/Edge/Samsung Internet/Android native install prompt
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.__utopyaDeferredPrompt = e;
    state = { ...state, deferredPrompt: e };
    notify();
  });

  window.addEventListener('appinstalled', () => {
    window.__utopyaDeferredPrompt = null;
    state = { ...state, isInstalled: true, deferredPrompt: null };
    notify();
  });

  // Track online / offline connectivity
  window.addEventListener('online', () => {
    state = { ...state, isOffline: false };
    notify();
  });
  window.addEventListener('offline', () => {
    state = { ...state, isOffline: true };
    notify();
  });

  // Register Service Worker in production builds so local Vite HMR stays unaffected
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    window.addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('/sw.js', { scope: '/' });

        const markUpdateReady = (worker) => {
          if (!worker) return;
          state = { ...state, updateAvailable: true, waitingWorker: worker };
          notify();
        };

        if (reg.waiting && navigator.serviceWorker.controller) {
          markUpdateReady(reg.waiting);
        }

        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              markUpdateReady(newWorker);
            }
          });
        });

        setInterval(() => {
          reg.update().catch(() => {});
        }, 30 * 60 * 1000);
      } catch (err) {
        console.warn('[PWA] Service Worker kaydı başarısız:', err);
      }
    });
  }
}

export function getPwaState() {
  return { ...state };
}

export function subscribePwaState(callback) {
  listeners.add(callback);
  callback({ ...state });
  return () => listeners.delete(callback);
}

export async function promptPwaInstall() {
  const promptEvent = state.deferredPrompt || (typeof window !== 'undefined' ? window.__utopyaDeferredPrompt : null);
  if (!promptEvent) {
    return { outcome: 'manual' };
  }
  try {
    await promptEvent.prompt();
    const result = await promptEvent.userChoice;
    window.__utopyaDeferredPrompt = null;
    state = {
      ...state,
      deferredPrompt: null,
      isInstalled: result?.outcome === 'accepted' ? true : state.isInstalled,
    };
    notify();
    return result || { outcome: 'dismissed' };
  } catch {
    return { outcome: 'manual' };
  }
}

export function applyPwaUpdate() {
  if (state.waitingWorker) {
    state.waitingWorker.postMessage({ type: 'SKIP_WAITING' });
  } else {
    window.location.reload();
  }
}
