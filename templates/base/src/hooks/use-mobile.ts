"use client";

import { useMediaQuery } from "@/hooks/use-media-query";

// Mesmo corte do breakpoint `md` do Tailwind e do Sidebar do shadcn.
export function useIsMobile() {
  return useMediaQuery("(max-width: 767px)");
}
