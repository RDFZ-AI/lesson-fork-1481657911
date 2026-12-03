import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist/frontend',
    rollupOptions: {
      input: ['index.html', 'game-friction.html', 'game-coulomb.html'],
    },
  },
});
