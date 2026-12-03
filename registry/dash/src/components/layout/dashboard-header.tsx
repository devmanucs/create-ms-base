"use client";

import { usePathname } from "next/navigation";

import { CommandMenu } from "@/components/layout/command-menu";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { listNavigationDestinations } from "@/config/navigation";

export function DashboardHeader() {
  const pathname = usePathname();
  const current = listNavigationDestinations().find(
    (destination) => destination.href === pathname,
  );

  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator className="mr-2 h-4" orientation="vertical" />

      {current ? (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>{current.group}</BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{current.label}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ) : null}

      <div className="ml-auto flex items-center gap-2">
        <CommandMenu />
        <ThemeToggle />
      </div>
    </header>
  );
}
