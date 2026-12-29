import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function firebaseCspPlugin(authDomainRaw: string | undefined): Plugin {
  const cleanDomain = (authDomainRaw ?? '').trim().toLowerCase();
  const validDomain =
    /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(
      cleanDomain,
    )
      ? ` https://${cleanDomain}`
      : '';
  return {
    name: 'firebase-csp-origin',
    transformIndexHtml(html) {
      return html.replaceAll('__FIREBASE_AUTH_ORIGIN__', validDomain);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  return {
  plugins: [react(), firebaseCspPlugin(env.VITE_FIREBASE_AUTH_DOMAIN ?? process.env.VITE_FIREBASE_AUTH_DOMAIN)],
  base: '/FFXIII-Guide/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'lucide-react'],
        },
      },
    },
  },
  };
});
