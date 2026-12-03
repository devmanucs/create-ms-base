import { siteConfig } from "@/config/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto w-full max-w-page px-6 py-8 text-muted-foreground text-sm">
        © {new Date().getFullYear()} {siteConfig.name}
      </div>
    </footer>
  );
}
