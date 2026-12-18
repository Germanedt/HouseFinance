// API pública de @hf/contracts. Esquemas Zod, códigos de error y cliente tipado.
export {
  ERROR_CATALOG,
  FIELD_ERROR_CODES,
  type ErrorCode,
  type ErrorDetails,
  type FieldErrorCode,
} from './errors/error-codes.js';
export {
  BillDirectionSchema,
  BillStatusSchema,
  ObligationStatusSchema,
  ObligationTypeSchema,
  type BillDirection,
  type BillStatus,
  type ObligationStatus,
  type ObligationType,
} from './shared/enums.schema.js';
export {
  CentsSchema,
  IdSchema,
  LocalDateSchema,
  YearMonthSchema,
  type Cents,
  type Id,
  type LocalDate,
  type YearMonth,
} from './shared/primitives.schema.js';
export {
  ErrorResponseSchema,
  FieldErrorSchema,
  type ErrorResponse,
  type FieldErrorResponse,
} from './shared/error-response.schema.js';
export {
  ApiError,
  InvalidApiResponseError,
  createApiClient,
  type ApiClient,
  type ApiClientOptions,
  type HttpMethod,
  type RequestOptions,
} from './client/apiClient.js';
