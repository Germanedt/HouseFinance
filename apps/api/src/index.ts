// Punto de entrada de la API. F0-13 añadirá el adaptador de Vercel (función serverless).
import { createApp } from './app.js';
import { readAppEnv } from './composition/container.js';

export const app = createApp(readAppEnv());
