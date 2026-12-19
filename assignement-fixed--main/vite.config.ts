import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig(() => {
  // Priority:
  // 1. VITE_BASE_PATH if you set it manually
  // 2. On GitHub Actions: the site lives at https://<user>.github.io/<repo>/
  // 3. Everywhere else (Netlify, local): the site is served from the root "/"
  const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1];
  const base =
    process.env.VITE_BASE_PATH ??
    (process.env.GITHUB_ACTIONS && repoName ? `/${repoName}/` : '/');

  return {
    plugins: [react()],
    base,
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  };
});
