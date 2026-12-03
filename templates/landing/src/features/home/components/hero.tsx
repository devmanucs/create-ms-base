import { siteConfig } from "@/config/site-config";

export function Hero() {
  return (
    <section className="mx-auto flex w-full max-w-page flex-col gap-6 px-6 py-24 md:py-32">
      <h1 className="font-heading font-semibold text-4xl tracking-tight md:text-6xl">
        {siteConfig.name}
      </h1>
      {siteConfig.description ? (
        <p className="max-w-2xl text-lg text-muted-foreground">{siteConfig.description}</p>
      ) : null}
    </section>
  );
}
