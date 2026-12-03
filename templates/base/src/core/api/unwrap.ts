export type Page<T> = { items: T[]; total: number };

// Únicos pontos que conhecem o formato do corpo das respostas do backend.
export function unwrap<T>(body: unknown): T {
  return body as T;
}

export function unwrapPage<T>(body: unknown): Page<T> {
  return body as Page<T>;
}

export function readErrorMessage(body: unknown): string | undefined {
  if (typeof body === "object" && body !== null && "message" in body) {
    return typeof body.message === "string" ? body.message : undefined;
  }
}
