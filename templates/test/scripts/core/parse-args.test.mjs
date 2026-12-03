import { parseArgs } from "./parse-args.mjs";

describe("parseArgs", () => {
  it("separa flags e presets", () => {
    expect(parseArgs(["--name=orders", "--dry-run"])).toEqual({
      flags: { dryRun: true, force: false, help: false },
      presets: { name: "orders" },
    });
  });

  it("recusa argumento desconhecido", () => {
    expect(() => parseArgs(["orders"])).toThrow("Argumento desconhecido");
  });
});
