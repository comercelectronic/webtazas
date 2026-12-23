import { defineConfig } from 'vite';

// `--mode crazygames` compiles the CrazyGames adapter in and drops the fullscreen button.
export default defineConfig(({ mode }) => ({
  base: './',
  define: { __PLATFORM__: JSON.stringify(mode === 'crazygames' ? 'crazygames' : 'web') },
  build: {
    outDir: mode === 'crazygames' ? 'dist-crazygames' : 'dist',
    target: 'es2022',
    chunkSizeWarningLimit: 900,
  },
  server: { host: true },
}));
