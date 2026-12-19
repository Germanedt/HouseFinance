import type { z } from 'zod';
import { ErrorResponseSchema, type FieldErrorResponse } from '../shared/error-response.schema.js';

/** Métodos HTTP que usa el cliente. */
export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export type ApiClientOptions = {
  /** URL base de la API, p. ej. `https://api.example.com` (sin `/v1`, lo añade cada ruta). */
  readonly baseUrl: string;
  /** Devuelve el token de acceso actual, o `null` si no hay sesión. */
  readonly getAccessToken: () => string | null;
  /** Implementación de `fetch`; por defecto la global. Se simula en las pruebas. */
  readonly fetch?: typeof globalThis.fetch;
};

export type RequestOptions<TSchema extends z.ZodType | null> = {
  readonly method: HttpMethod;
  /** Ruta relativa a la base, con su prefijo de versión (`/v1/obligations`). */
  readonly path: string;
  readonly body?: unknown;
  /** Esquema de la respuesta de éxito; `null` para respuestas sin cuerpo (204). */
  readonly responseSchema: TSchema;
};

/** Respuesta de error de la API, ya leída: `code` es el de su catálogo. */
export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fields: readonly FieldErrorResponse[];
  readonly details: Readonly<Record<string, unknown>> | undefined;

  constructor(input: {
    status: number;
    code: string;
    fields?: readonly FieldErrorResponse[];
    details?: Readonly<Record<string, unknown>>;
  }) {
    super(input.code);
    this.name = 'ApiError';
    this.status = input.status;
    this.code = input.code;
    this.fields = input.fields ?? [];
    this.details = input.details;
  }
}

/**
 * La respuesta de éxito no cumple el contrato. Es un fallo nuestro (API o cliente
 * desalineados), no un error de negocio, por eso no tiene código del catálogo.
 */
export class InvalidApiResponseError extends Error {
  readonly status: number;

  constructor(status: number, issues: string) {
    super(`Respuesta no válida del contrato (HTTP ${String(status)}): ${issues}`);
    this.name = 'InvalidApiResponseError';
    this.status = status;
  }
}

export type ApiClient = {
  request<TSchema extends z.ZodType | null>(
    options: RequestOptions<TSchema>,
  ): Promise<TSchema extends z.ZodType ? z.output<TSchema> : undefined>;
};

/** Cliente HTTP base: añade el token, valida cada respuesta y traduce los errores a `ApiError`. */
export function createApiClient(options: ApiClientOptions): ApiClient {
  const fetchImpl = options.fetch ?? globalThis.fetch;

  return {
    async request<TSchema extends z.ZodType | null>(
      request: RequestOptions<TSchema>,
    ): Promise<TSchema extends z.ZodType ? z.output<TSchema> : undefined> {
      const headers = new Headers({ Accept: 'application/json' });
      const token = options.getAccessToken();
      if (token !== null) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      if (request.body !== undefined) {
        headers.set('Content-Type', 'application/json');
      }

      const response = await fetchImpl(`${options.baseUrl}${request.path}`, {
        method: request.method,
        headers,
        ...(request.body === undefined ? {} : { body: JSON.stringify(request.body) }),
      });

      if (!response.ok) {
        throw await readApiError(response);
      }

      if (request.responseSchema === null || response.status === 204) {
        return undefined as never;
      }

      const parsed = request.responseSchema.safeParse(await readJson(response));
      if (!parsed.success) {
        throw new InvalidApiResponseError(
          response.status,
          parsed.error.issues.map((issue) => issue.path.join('.')).join(', ') || 'forma inesperada',
        );
      }
      return parsed.data as never;
    },
  };
}

async function readApiError(response: Response): Promise<ApiError> {
  const parsed = ErrorResponseSchema.safeParse(await readJson(response));
  if (!parsed.success) {
    // Un cuerpo que no es de error de la API (p. ej. un proxy caído) se trata como error interno.
    return new ApiError({ status: response.status, code: 'INTERNAL_ERROR' });
  }
  const { code, fields, details } = parsed.data.error;
  return new ApiError({
    status: response.status,
    code,
    fields: fields ?? [],
    ...(details === undefined ? {} : { details }),
  });
}

/** Lee el cuerpo como JSON; `undefined` si no es JSON (la validación posterior lo rechaza). */
async function readJson(response: Response): Promise<unknown> {
  try {
    return (await response.json()) as unknown;
  } catch {
    return undefined;
  }
}
