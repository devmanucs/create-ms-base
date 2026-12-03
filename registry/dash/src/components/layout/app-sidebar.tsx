"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAVIGATION_ICONS } from "@/components/layout/navigation-icons";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NAVIGATION_GROUPS } from "@/config/navigation";
import { siteConfig } from "@/config/site-config";

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarHeader>
        <span className="truncate px-2 py-1.5 font-heading font-semibold">{siteConfig.name}</span>
      </SidebarHeader>

      <SidebarContent>
        {NAVIGATION_GROUPS.map((group) => (
          <SidebarGroup key={group.id}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    disabled={!item.href && !item.items}
                    isActive={item.href === pathname}
                    render={item.href ? <Link href={item.href} /> : undefined}
                  >
                    {item.icon ? NAVIGATION_ICONS[item.icon] : null}
                    <span>{item.label}</span>
                  </SidebarMenuButton>

                  {item.items ? (
                    <SidebarMenuSub>
                      {item.items.map((child) => (
                        <SidebarMenuSubItem key={child.label}>
                          <SidebarMenuSubButton
                            aria-disabled={!child.href || undefined}
                            isActive={child.href === pathname}
                            render={child.href ? <Link href={child.href} /> : undefined}
                          >
                            <span>{child.label}</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  );
}
