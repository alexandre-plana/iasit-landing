import { describe, expect, it } from "vitest";
import { STEP_ORDER, contextSources, steps } from "@/data/landing-data";

describe("landing data", () => {
  it("defines the logical run → verify → fix lifecycle", () => {
    expect(STEP_ORDER).toEqual(["run", "verify", "fix"]);
  });

  it("keeps every step addressable and internally consistent", () => {
    for (const key of STEP_ORDER) {
      const step = steps[key];
      expect(step.key).toBe(key);
      expect(step.blocks.length).toBeGreaterThan(0);
      expect(step.updates.length).toBeGreaterThan(0);
      expect(step.stateRows.length).toBeGreaterThan(0);
      expect(step.tokenPercent).toBeGreaterThan(0);
      expect(step.tokenPercent).toBeLessThanOrEqual(100);
    }
  });

  it("only injects existing context source ids", () => {
    const sourceIds = new Set(contextSources.map((source) => source.id));

    for (const key of STEP_ORDER) {
      for (const injectedId of steps[key].injectedSourceIds) {
        expect(sourceIds.has(injectedId)).toBe(true);
      }
    }
  });

  it("injects findings into fix but not run", () => {
    expect(steps.fix.injectedSourceIds).toContain("findings");
    expect(steps.run.injectedSourceIds).not.toContain("findings");
  });
});
