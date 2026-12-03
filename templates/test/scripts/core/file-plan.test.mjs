import { buildFilePlan } from "./file-plan.mjs";
import { createModuleSpec } from "./module-spec.mjs";

const ANSWERS = { name: "orders", label: "Pedidos", description: "", route: "/pedidos" };

describe("buildFilePlan", () => {
  it("gera tabela, tipo e mocks no dash, com a rota dentro de (dashboard)", () => {
    const paths = buildFilePlan(createModuleSpec({ ...ANSWERS, entity: "Order" }, "dash")).map(
      (file) => file.path,
    );

    expect(paths).toEqual([
      "src/features/orders/module.ts",
      "src/features/orders/feature.tsx",
      "src/features/orders/types/order.ts",
      "src/features/orders/__mocks__/order-mocks.ts",
      "src/features/orders/components/orders-table.tsx",
      "src/app/(dashboard)/pedidos/page.tsx",
    ]);
  });

  it("gera só módulo, feature e rota fora do dash", () => {
    const paths = buildFilePlan(createModuleSpec(ANSWERS, "landing")).map((file) => file.path);

    expect(paths).toEqual([
      "src/features/orders/module.ts",
      "src/features/orders/feature.tsx",
      "src/app/pedidos/page.tsx",
    ]);
  });

  it("escapa o texto digitado no module.ts", () => {
    const [moduleFile] = buildFilePlan(createModuleSpec({ ...ANSWERS, label: 'Pedidos "VIP"' }, "minimal"));

    expect(moduleFile.content).toContain('label: "Pedidos \\"VIP\\""');
  });
});
