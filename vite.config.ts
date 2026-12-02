import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const AI_STUDIO_PREVIEW_HOSTS = [
  'ais-dev-u2lk3tl45mznq4yjpkaqk2-656569442685.europe-west2.run.app',
  'ais-pre-u2lk3tl45mznq4yjpkaqk2-656569442685.europe-west2.run.app',
] as const;

function resolveTrustedDevHosts(): string[] {
  const hosts = new Set<string>([
    'localhost',
    '127.0.0.1',
    ...AI_STUDIO_PREVIEW_HOSTS,
  ]);

  const appUrl = process.env.APP_URL?.trim();
  if (appUrl) {
    try {
      const parsed = new URL(appUrl);
      if (parsed.hostname) {
        hosts.add(parsed.hostname.toLowerCase());
      }
    } catch {
      // Ignore malformed APP_URL
    }
  }

  const additionalHosts =
    process.env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS?.split(',') ?? [];
  for (const raw of additionalHosts) {
    const candidate = raw.trim().toLowerCase();
    if (
      candidate &&
      candidate !== '*' &&
      !candidate.startsWith('.') &&
      !candidate.includes('*') &&
      !candidate.includes('/')
    ) {
      hosts.add(candidate);
    }
  }

  return Array.from(hosts);
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      outDir: 'dist',
      emptyOutDir: true,
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: resolveTrustedDevHosts(),
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
