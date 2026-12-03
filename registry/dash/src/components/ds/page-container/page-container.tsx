import Link from "next/link";
import type { ComponentProps } from "react";

import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder";
import { cn } from "@/core/utils/cn";

// Toda tela do dashboard nasce com a mesma largura, o mesmo ritmo vertical e a mesma escala de título.
export function PageContainer({ className, ...props }: ComponentProps<"section">) {
  return (
    <section
      className={cn("mx-auto flex w-full min-w-0 max-w-page flex-col gap-6", className)}
      {...props}
    />
  );
}

export function PageHeader({ className, ...props }: ComponentProps<"header">) {
  return (
    <header
      className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}
      {...props}
    />
  );
}

export function PageHeading({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("min-w-0 space-y-1", className)} {...props} />;
}

export function PageTitle({ className, ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={cn("min-w-0 font-heading font-semibold text-2xl tracking-tight md:text-3xl", className)}
      {...props}
    />
  );
}

export function PageDescription({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("max-w-2xl text-muted-foreground text-sm", className)} {...props} />;
}

export function PageActions({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex shrink-0 flex-wrap items-center gap-2", className)} {...props} />;
}

// `min-w-0` impede a data table de esticar a coluna e empurrar o conteúdo para fora da tela.
export function PageContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex min-w-0 flex-col gap-6", className)} {...props} />;
}

export function PageBackLink({ children, className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "inline-flex w-fit items-center gap-1.5 font-medium text-muted-foreground text-sm transition-colors hover:text-foreground",
        className,
      )}
      {...props}
    >
      <IconPlaceholder
        lucide="ArrowLeftIcon"
        hugeicons="ArrowLeft01Icon"
        phosphor="ArrowLeftIcon"
        aria-hidden="true"
        className="size-4"
      />
      {children}
    </Link>
  );
}
