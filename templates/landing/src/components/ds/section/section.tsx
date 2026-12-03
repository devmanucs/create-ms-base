import { type ComponentProps, type ReactNode, useId } from "react";

import { cn } from "@/core/utils/cn";

export type SectionProps = Omit<ComponentProps<"section">, "title"> & {
  title: string;
  description?: ReactNode;
};

export function Section({ title, description, className, children, ...props }: SectionProps) {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn("mx-auto w-full max-w-page px-6 py-16 md:py-24", className)}
      {...props}
    >
      <div className="mb-8 max-w-2xl space-y-2">
        <h2
          className="font-heading font-semibold text-2xl tracking-tight md:text-3xl"
          id={headingId}
        >
          {title}
        </h2>
        {description ? <p className="text-muted-foreground">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
