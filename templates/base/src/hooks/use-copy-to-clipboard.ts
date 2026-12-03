"use client";

import { useCallback, useRef, useState } from "react";

export function useCopyToClipboard(resetAfterMs = 2000) {
  const [hasCopied, setHasCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = useCallback(
    async (text: string) => {
      await navigator.clipboard.writeText(text);
      setHasCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setHasCopied(false), resetAfterMs);
    },
    [resetAfterMs],
  );

  return { hasCopied, copy };
}
