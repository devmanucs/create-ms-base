import { toKebab, toPascal, toUpperSnake } from "./names.mjs";

describe("names", () => {
  it("converte entre kebab, Pascal e UPPER_SNAKE", () => {
    expect(toKebab("PurchaseOrder")).toBe("purchase-order");
    expect(toPascal("purchase-orders")).toBe("PurchaseOrders");
    expect(toUpperSnake("purchase-orders")).toBe("PURCHASE_ORDERS");
  });
});
