import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const base = process.env.BASE_PATH || '/';
if (!/^\/(?:[a-zA-Z0-9._~-]+\/)*$/.test(base)) throw new Error('BASE_PATH must start and end with /');
export default defineConfig({
  base,
  build: { outDir: 'dist/public', emptyOutDir: true, rollupOptions: { input: {
    index: resolve('index.html'), friction: resolve('game-friction.html'), coulomb: resolve('game-coulomb.html')
  } } }
});
