import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const configuredBase = process.env.NEXT_PUBLIC_BASE_PATH || process.env.BASE_PATH || '/';
const base = configuredBase.endsWith('/') ? configuredBase : configuredBase + '/';
if (!/^\/(?:[a-zA-Z0-9._~-]+\/)*$/.test(base)) throw new Error('Invalid lesson base path');
export default defineConfig({
  base,
  build: { outDir: 'dist/public', emptyOutDir: true, rollupOptions: { input: {
    index: resolve('index.html'), friction: resolve('game-friction.html'), coulomb: resolve('game-coulomb.html')
  } } }
});
