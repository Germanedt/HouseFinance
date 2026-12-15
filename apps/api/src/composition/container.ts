// Único sitio que crea implementaciones de infraestructura (`@hf/db`, adaptadores de `apps/api`)
// y las conecta con los casos de uso. En F0-12 todavía no hay casos de uso que componer:
// F1-01 añade `SupabaseAuthService`; las fases siguientes añaden los repositorios de `@hf/db`.
export type AppEnv = {
  readonly webOrigin: string;
};

export function readAppEnv(source: NodeJS.ProcessEnv = process.env): AppEnv {
  return {
    webOrigin: source['WEB_ORIGIN'] ?? '',
  };
}
