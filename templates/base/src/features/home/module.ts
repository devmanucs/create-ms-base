import type { AppModuleConfig } from "@/config/app-module";

export const HOME_MODULE = {
  id: "home",
  label: "Home",
  description: "Página inicial.",
  routes: { home: "/" },
  flags: { enabled: true },
} as const satisfies AppModuleConfig;
