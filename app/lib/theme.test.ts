import { describe, it, expect } from "vitest";
import { applyTheme, THEME_STORAGE_KEY } from "./theme";

function fakePage({ storageThrows = false } = {}) {
  const classes = new Set<string>();
  const stored = new Map<string, string>();
  return {
    classes,
    stored,
    target: {
      root: {
        classList: {
          toggle(token: string, force: boolean) {
            if (force) classes.add(token);
            else classes.delete(token);
          },
        },
      },
      storage: {
        setItem(key: string, value: string) {
          if (storageThrows) throw new Error("QuotaExceededError");
          stored.set(key, value);
        },
      },
    },
  };
}

describe("applyTheme", () => {
  it("is keyed where root.tsx looks for it", () => {
    expect(THEME_STORAGE_KEY).toBe("cadence-theme");
  });

  it("turns dark mode on and remembers it", () => {
    const page = fakePage();
    applyTheme(true, page.target);
    expect([...page.classes]).toEqual(["dark"]);
    expect(page.stored.get("cadence-theme")).toBe("dark");
  });

  it("turns dark mode off and remembers it", () => {
    const page = fakePage();
    page.classes.add("dark");
    applyTheme(false, page.target);
    expect([...page.classes]).toEqual([]);
    expect(page.stored.get("cadence-theme")).toBe("light");
  });

  it("still switches the page when storage refuses the write", () => {
    const page = fakePage({ storageThrows: true });
    expect(() => applyTheme(true, page.target)).not.toThrow();
    expect([...page.classes]).toEqual(["dark"]);
  });
});
