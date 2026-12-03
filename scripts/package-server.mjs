import { cp, rm } from 'node:fs/promises';

const dest = 'dist/server';
await rm(dest, { recursive: true, force: true });
await cp('server', dest, { recursive: true });
await cp('dist/frontend', dest + '/public', { recursive: true });
