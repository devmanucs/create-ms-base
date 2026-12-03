import { createModuleSpec, questionsFor } from "./module-spec.mjs";

const ANSWERS = { name: "purchase-orders", label: "Pedidos", description: "", route: "/pedidos" };

describe("module-spec", () => {
  it("só pergunta a entidade no dash", () => {
    expect(questionsFor("dash").map((question) => question.id)).toContain("entity");
    expect(questionsFor("landing").map((question) => question.id)).not.toContain("entity");
  });

  it("deriva os nomes de código", () => {
    const spec = createModuleSpec({ ...ANSWERS, entity: "PurchaseOrder" }, "dash");

    expect(spec.constName).toBe("PURCHASE_ORDERS_MODULE");
    expect(spec.componentPrefix).toBe("PurchaseOrders");
    expect(spec.entityFile).toBe("purchase-order");
  });

  it("recusa rota fora do padrão", () => {
    expect(() => createModuleSpec({ ...ANSWERS, route: "pedidos" }, "minimal")).toThrow();
  });
});
