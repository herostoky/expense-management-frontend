import { describe, it, expect } from "vitest";
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { uiComponents } from "./component-registry";

describe("UI book component registry", () => {
  it("lists every primitive in src/components/ui", () => {
    const dir = join(process.cwd(), "src", "components", "ui");
    const files = readdirSync(dir)
      .filter((file) => file.endsWith(".tsx") && !file.endsWith(".test.tsx"))
      .sort();
    const registered = uiComponents.map((entry) => entry.file).sort();

    expect(registered).toEqual(files);
  });
});
