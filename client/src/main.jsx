import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { SiteSettingsProvider } from './context/SiteSettingsContext';
import { initPwa } from './utils/pwa';

// Initialize PWA listeners and Service Worker before React mounts
initPwa();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SiteSettingsProvider>
      <App />
    </SiteSettingsProvider>
  </StrictMode>
);
