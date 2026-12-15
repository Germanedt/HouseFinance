// App Hono preparada para que cada fase solo añada sus rutas (F0-12).
import { OpenAPIHono } from '@hono/zod-openapi';
import { cors } from 'hono/cors';
import { errorHandler } from './middlewares/error-handler.middleware.js';
import { buildValidationError } from './middlewares/validation.js';

export type CreateAppOptions = {
  /** Origen permitido por CORS; solo la web del proyecto. */
  readonly webOrigin: string;
};

export function createApp(options: CreateAppOptions): OpenAPIHono {
  const app = new OpenAPIHono({
    defaultHook: (result) => {
      if (!result.success) {
        throw buildValidationError(result.error);
      }
    },
  });

  app.use(
    '*',
    cors({
      origin: options.webOrigin,
      allowMethods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
      allowHeaders: ['Content-Type', 'Authorization'],
    }),
  );

  app.onError(errorHandler);

  app.doc31('/v1/openapi.json', {
    openapi: '3.1.0',
    info: {
      title: 'HouseFinance API',
      version: '0.1.0',
    },
  });

  return app;
}
