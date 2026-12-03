import type { MetadataRoute } from "next";

import { APP_MODULES } from "@/config/app-modules";
import { siteConfig } from "@/config/site-config";

// Lista as rotas fixas dos módulos registrados; rotas com parâmetro ficam de fora.
export default function sitemap(): MetadataRoute.Sitemap {
  return APP_MODULES.flatMap((appModule) => Object.values(appModule.routes))
    .filter((route) => typeof route === "string")
    .map((route) => ({ url: new URL(route, siteConfig.url).toString() }));
}
