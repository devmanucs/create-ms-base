// Ausente usa o padrão; presente, só "true" liga. Leia sempre `process.env.NEXT_PUBLIC_X`
// por extenso: acesso dinâmico não é substituído no bundle do navegador.
export function readBooleanFlag(value: string | undefined, defaultValue: boolean) {
  return value === undefined ? defaultValue : value === "true";
}

export const FEATURE_FLAGS = {} as const;
