import { describe, expect, it } from "vitest";

import { cn } from "./cn";

describe("cn", () => {
  it("mergea clases de Tailwind conservando la ultima clase conflictiva", () => {
    expect(cn("px-2 py-2", "px-4", "text-sm")).toBe("py-2 px-4 text-sm");
  });
});
