const importLine = (spec) =>
  `import { ${spec.constName} } from "@/features/${spec.name}/module";\n`;

// Transformações texto → texto; rodar duas vezes não duplica nada.
export function registerModule(source, spec) {
  if (source.includes(spec.constName)) return source;

  const pattern = /export const APP_MODULES = \[([\s\S]*?)\] as const;/;

  if (!pattern.test(source)) {
    throw new Error("Não encontrei `export const APP_MODULES = [...] as const;` em app-modules.ts.");
  }

  const registered = source.replace(pattern, (_, items) => {
    const modules = [...items.split(",").map((item) => item.trim()), spec.constName].filter(Boolean);

    return `export const APP_MODULES = [${modules.join(", ")}] as const;`;
  });

  return importLine(spec) + registered;
}

export function addNavigationItem(source, spec) {
  if (source.includes(`${spec.constName}.routes.list`)) return source;

  const start = source.indexOf("items: [", source.indexOf("NAVIGATION_GROUPS"));

  if (start === -1) {
    throw new Error("Não encontrei a lista `items: [` do primeiro grupo em navigation.ts.");
  }

  let depth = 0;
  let end = start + "items: ".length;

  for (; end < source.length; end++) {
    if (source[end] === "[") depth++;
    if (source[end] === "]" && --depth === 0) break;
  }

  const before = source.slice(0, end).trimEnd();
  const separator = before.endsWith("[") || before.endsWith(",") ? "" : ",";
  const item = ` { label: ${spec.constName}.label, href: ${spec.constName}.routes.list }`;

  return importLine(spec) + before + separator + item + source.slice(end);
}
