import { HOME_MODULE } from "@/features/home/module";

export type NavigationIcon = "home";

export interface NavigationItem {
  label: string;
  href?: string;
  icon?: NavigationIcon;
  items?: ReadonlyArray<NavigationItem>;
}

export interface NavigationGroup {
  id: string;
  label: string;
  items: ReadonlyArray<NavigationItem>;
}

// Árvore única: a sidebar, a paleta de comandos e o breadcrumb leem daqui.
// Item sem `href` e sem `items` aparece desabilitado e não vira rota.
export const NAVIGATION_GROUPS: ReadonlyArray<NavigationGroup> = [
  {
    id: "general",
    label: "Geral",
    items: [{ label: HOME_MODULE.label, href: HOME_MODULE.routes.home, icon: "home" }],
  },
];

export interface NavigationDestination {
  group: string;
  label: string;
  href: string;
}

export function listNavigationDestinations(
  groups: ReadonlyArray<NavigationGroup> = NAVIGATION_GROUPS,
): NavigationDestination[] {
  return groups.flatMap((group) =>
    group.items.flatMap((item) => [
      ...(item.href ? [{ group: group.label, label: item.label, href: item.href }] : []),
      ...(item.items ?? []).flatMap((child) =>
        child.href
          ? [{ group: group.label, label: `${item.label} · ${child.label}`, href: child.href }]
          : [],
      ),
    ]),
  );
}
