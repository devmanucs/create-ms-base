"use client";

import { useTheme } from "next-themes";

import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder";
import { Button } from "@/components/ui/button";

// Os dois ícones ficam no HTML e o CSS escolhe qual mostrar: o servidor não sabe o tema.
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      aria-label="Alternar tema"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      size="icon-sm"
      type="button"
      variant="ghost"
    >
      <IconPlaceholder
        lucide="SunIcon"
        hugeicons="Sun03Icon"
        phosphor="SunIcon"
        aria-hidden="true"
        className="dark:hidden"
      />
      <IconPlaceholder
        lucide="MoonIcon"
        hugeicons="Moon02Icon"
        phosphor="MoonIcon"
        aria-hidden="true"
        className="hidden dark:block"
      />
    </Button>
  );
}
