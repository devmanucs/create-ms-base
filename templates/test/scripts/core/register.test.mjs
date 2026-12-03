import { addNavigationItem, registerModule } from "./register.mjs";

const SPEC = { name: "orders", constName: "ORDERS_MODULE" };

const APP_MODULES = `import { HOME_MODULE } from "@/features/home/module";

export const APP_MODULES = [HOME_MODULE] as const;
`;

const NAVIGATION = `export const NAVIGATION_GROUPS: ReadonlyArray<NavigationGroup> = [
  {
    id: "general",
    label: "Geral",
    items: [{ label: HOME_MODULE.label, href: HOME_MODULE.routes.home, icon: "home" }],
  },
];
`;

describe("registerModule", () => {
  it("importa e acrescenta o módulo ao registro, uma vez só", () => {
    const once = registerModule(APP_MODULES, SPEC);

    expect(once).toContain('import { ORDERS_MODULE } from "@/features/orders/module";');
    expect(once).toContain("export const APP_MODULES = [HOME_MODULE, ORDERS_MODULE] as const;");
    expect(registerModule(once, SPEC)).toBe(once);
  });
});

describe("addNavigationItem", () => {
  it("acrescenta o item ao primeiro grupo, uma vez só", () => {
    const once = addNavigationItem(NAVIGATION, SPEC);

    expect(once).toContain(
      'icon: "home" }, { label: ORDERS_MODULE.label, href: ORDERS_MODULE.routes.list }]',
    );
    expect(addNavigationItem(once, SPEC)).toBe(once);
  });
});
