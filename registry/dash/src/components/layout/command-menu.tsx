"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import { listNavigationDestinations } from "@/config/navigation";

export function CommandMenu() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const groups = Object.groupBy(listNavigationDestinations(), (destination) => destination.group);

  // eslint-disable-next-line no-restricted-syntax -- o atalho global precisa ouvir o teclado no document.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setIsOpen((open) => !open);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelect = (href: string) => {
    setIsOpen(false);
    router.push(href);
  };

  return (
    <>
      <Button
        aria-keyshortcuts="Control+K Meta+K"
        aria-label="Buscar módulo"
        className="text-muted-foreground"
        onClick={() => setIsOpen(true)}
        size="sm"
        type="button"
        variant="outline"
      >
        <IconPlaceholder
          lucide="SearchIcon"
          hugeicons="Search01Icon"
          phosphor="MagnifyingGlassIcon"
          aria-hidden="true"
        />
        <span className="hidden sm:inline">Buscar módulo...</span>
        <Kbd className="hidden sm:inline-flex">Ctrl K</Kbd>
      </Button>

      <CommandDialog
        description="Pesquise um módulo e vá direto para ele."
        onOpenChange={setIsOpen}
        open={isOpen}
        title="Navegar"
      >
        {/* O CommandDialog só desenha o diálogo; o contexto do cmdk vem do Command. */}
        <Command>
          <CommandInput placeholder="Buscar módulo..." />
          <CommandList>
            <CommandEmpty>Nenhum resultado</CommandEmpty>
            {Object.entries(groups).map(([group, destinations]) => (
              <CommandGroup heading={group} key={group}>
                {destinations?.map((destination) => (
                  <CommandItem
                    key={destination.href}
                    onSelect={() => handleSelect(destination.href)}
                    value={destination.label}
                  >
                    {destination.label}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
