const featureDir = (spec) => `src/features/${spec.name}`;

function routeFile(spec) {
  const group = spec.projectType === "dash" ? "(dashboard)" : "";
  const path = ["src/app", group, spec.route.slice(1), "page.tsx"].filter(Boolean).join("/");

  return {
    path,
    content: `import { ${spec.componentPrefix}Feature } from "@/features/${spec.name}/feature";

export default function Page() {
  return <${spec.componentPrefix}Feature />;
}
`,
  };
}

function moduleFile(spec) {
  return {
    path: `${featureDir(spec)}/module.ts`,
    content: `import type { AppModuleConfig } from "@/config/app-module";

export const ${spec.constName} = {
  id: "${spec.name}",
  label: ${JSON.stringify(spec.label)},
  description: ${JSON.stringify(spec.description)},
  routes: { list: "${spec.route}" },
  flags: { enabled: true },
} as const satisfies AppModuleConfig;
`,
  };
}

function simpleFeatureFile(spec) {
  return {
    path: `${featureDir(spec)}/feature.tsx`,
    content: `import { ${spec.constName} } from "@/features/${spec.name}/module";

export function ${spec.componentPrefix}Feature() {
  return (
    <main className="mx-auto w-full max-w-page px-6 py-16">
      <h1 className="font-heading font-semibold text-3xl tracking-tight">{${spec.constName}.label}</h1>
    </main>
  );
}
`,
  };
}

function dashFiles(spec) {
  const { componentPrefix, constName, entity, entityFile, name } = spec;
  const mocksConst = `${entityFile.replaceAll("-", "_").toUpperCase()}_MOCKS`;
  const description = spec.description
    ? `\n          <PageDescription>{${constName}.description}</PageDescription>`
    : "";

  return [
    {
      path: `${featureDir(spec)}/feature.tsx`,
      content: `import { ${componentPrefix}Table } from "@/features/${name}/components/${name}-table";
import { ${constName} } from "@/features/${name}/module";
import {
  PageContainer,
  PageContent,${spec.description ? "\n  PageDescription," : ""}
  PageHeader,
  PageHeading,
  PageTitle,
} from "@ds/page-container/page-container";

export function ${componentPrefix}Feature() {
  return (
    <PageContainer>
      <PageHeader>
        <PageHeading>
          <PageTitle>{${constName}.label}</PageTitle>${description}
        </PageHeading>
      </PageHeader>
      <PageContent>
        <${componentPrefix}Table />
      </PageContent>
    </PageContainer>
  );
}
`,
    },
    {
      path: `${featureDir(spec)}/types/${entityFile}.ts`,
      content: `export type ${entity} = {
  id: string;
  name: string;
  createdAt: Date;
};
`,
    },
    {
      path: `${featureDir(spec)}/__mocks__/${entityFile}-mocks.ts`,
      content: `import { fakerPT_BR as faker } from "@faker-js/faker";

import type { ${entity} } from "@/features/${name}/types/${entityFile}";

faker.seed(42);

export const ${mocksConst}: ${entity}[] = Array.from({ length: 24 }, () => ({
  id: faker.string.uuid(),
  name: faker.person.fullName(),
  createdAt: faker.date.past({ refDate: "2026-01-01" }),
}));
`,
    },
    {
      path: `${featureDir(spec)}/components/${name}-table.tsx`,
      content: `"use client";

import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

import { ${mocksConst} } from "@/features/${name}/__mocks__/${entityFile}-mocks";
import type { ${entity} } from "@/features/${name}/types/${entityFile}";
import { createDataTableColumnHelper } from "@ds/data-table/create-column-helper";
import { DataTable } from "@ds/data-table/data-table";
import { DataTableColumnHeader } from "@ds/data-table/data-table-column-header";

const columnHelper = createDataTableColumnHelper<${entity}>();

const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Nome" />,
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  columnHelper.accessor("createdAt", {
    header: ({ column }) => <DataTableColumnHeader column={column} title="Criado em" />,
    cell: (info) => format(info.getValue(), "dd/MM/yyyy", { locale: ptBR }),
    meta: { align: "end" },
  }),
]);

export function ${componentPrefix}Table() {
  return <DataTable columns={columns} data={${mocksConst}} getRowId={(row) => row.id} />;
}
`,
    },
  ];
}

export function buildFilePlan(spec) {
  const featureFiles = spec.projectType === "dash" ? dashFiles(spec) : [simpleFeatureFile(spec)];

  return [moduleFile(spec), ...featureFiles, routeFile(spec)];
}
