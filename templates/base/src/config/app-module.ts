export type AppModuleRoute = string | ((...params: string[]) => string);

export interface AppModuleConfig {
  id: string;
  label: string;
  description: string;
  routes: Readonly<Record<string, AppModuleRoute>>;
  flags: Readonly<Record<string, boolean>>;
}
