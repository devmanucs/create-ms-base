import type { ReactNode } from "react";

import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder";
import type { NavigationIcon } from "@/config/navigation";

// A configuração guarda o nome do ícone; o desenho vem daqui.
export const NAVIGATION_ICONS: Record<NavigationIcon, ReactNode> = {
  home: <IconPlaceholder lucide="HouseIcon" hugeicons="Home01Icon" phosphor="HouseIcon" />,
};
