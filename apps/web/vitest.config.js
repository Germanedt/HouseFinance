import { createVitestConfig } from '@hf/config/vitest';
import { defineConfig, mergeConfig } from 'vitest/config';

// La web toca el DOM (localStorage, document.documentElement): necesita jsdom en vez del
// entorno "node" por defecto de @hf/config.
export default mergeConfig(createVitestConfig(), defineConfig({ test: { environment: 'jsdom' } }));
