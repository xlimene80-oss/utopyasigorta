import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

async function loadTailwindcss() {
  const mod = await import('@tailwindcss/vite');
  return mod.default;
}

/**
 * Custom Vite plugin:
 * Automatically injects the exact built JS/CSS/font/image asset list and a unique
 * build cache version into dist/sw.js so the PWA works 100% offline and always
 * invalidates stale caches cleanly on every Render deployment.
 */
function pwaServiceWorkerPlugin() {
  return {
    name: 'vssigorta-pwa-sw-inject',
    apply: 'build',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const swPath = path.join(distDir, 'sw.js');
      if (!fs.existsSync(swPath)) return;

      const collectUrls = (dir, prefix = '') => {
        if (!fs.existsSync(dir)) return [];
        const results = [];
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          const rel = `${prefix}/${entry.name}`;
          if (entry.isDirectory()) {
            results.push(...collectUrls(full, rel));
          } else {
            results.push(rel);
          }
        }
        return results;
      };

      const builtAssets = [
        ...collectUrls(path.join(distDir, 'assets'), '/assets'),
        ...collectUrls(path.join(distDir, 'fonts'), '/fonts'),
      ];

      const buildVersion = `vssigorta-pwa-v5-${Date.now()}`;
      let swContent = fs.readFileSync(swPath, 'utf-8');
      swContent = swContent
        .replace(
          "const CACHE_NAME = 'vssigorta-pwa-v5-dev'; /* __PWA_CACHE_NAME__ */",
          `const CACHE_NAME = ${JSON.stringify(buildVersion)};`
        )
        .replace(
          'const BUILD_ASSETS = []; /* __PWA_BUILD_ASSETS__ */',
          `const BUILD_ASSETS = ${JSON.stringify(builtAssets, null, 2)};`
        );

      fs.writeFileSync(swPath, swContent, 'utf-8');
      console.log(
        `[PWA] dist/sw.js derlendi: ${buildVersion} (${builtAssets.length} varlık önbelleğe eklendi)`
      );
    },
  };
}

export default defineConfig(async () => {
  const tailwindcss = await loadTailwindcss();
  return {
    plugins: [react(), tailwindcss(), pwaServiceWorkerPlugin()],
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:5000',
          changeOrigin: true,
        },
      },
    },
  };
});
