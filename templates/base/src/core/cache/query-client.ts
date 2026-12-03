import { isServer, QueryClient } from "@tanstack/react-query";

const DEFAULT_STALE_TIME_MS = 30_000;

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: { queries: { staleTime: DEFAULT_STALE_TIME_MS } },
  });
}

let browserQueryClient: QueryClient | undefined;

// No servidor cada requisição ganha um cliente; no navegador ele é único.
export function getQueryClient() {
  if (isServer) return makeQueryClient();

  browserQueryClient ??= makeQueryClient();

  return browserQueryClient;
}
