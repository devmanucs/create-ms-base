import { siteConfig } from "@/config/site-config";

export function HomeFeature() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <h1 className="font-heading text-2xl font-medium">{siteConfig.name}</h1>
    </main>
  );
}
