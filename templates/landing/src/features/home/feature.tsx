import { SiteFooter } from "@/components/layout/site-footer";
import { Hero } from "@/features/home/components/hero";
import { Section } from "@ds/section/section";

export function HomeFeature() {
  return (
    <>
      <main>
        <Hero />
        <Section title="Seção 1" />
        <Section title="Seção 2" />
      </main>
      <SiteFooter />
    </>
  );
}
