import { describe, expect, it } from "vitest";
import {
  FIRST_SECTION,
  LAST_SECTION,
  SECTIONS,
  STEPS,
  findSection,
  nextSection,
  previousSection,
  stepIdForSection,
} from "@/lib/sections";

describe("sections", () => {
  it("lists twelve sections across four steps, three per step", () => {
    expect(STEPS.map((s) => s.title)).toEqual([
      "Brief",
      "Strategy",
      "Concept",
      "Execution",
    ]);
    expect(STEPS.every((s) => s.sections.length === 3)).toBe(true);
    expect(SECTIONS).toHaveLength(12);
    expect(new Set(SECTIONS.map((s) => s.key)).size).toBe(12);
  });

  it("starts at campaign basics and ends at timeline management", () => {
    expect(FIRST_SECTION).toBe("campaign-basics");
    expect(LAST_SECTION).toBe("timeline-management");
  });

  it("moves forward and back, crossing step boundaries", () => {
    expect(nextSection("strategic-objectives")).toBe("strategy-selection");
    expect(previousSection("strategy-selection")).toBe("strategic-objectives");
  });

  it("stays put at either end", () => {
    expect(previousSection(FIRST_SECTION)).toBe(FIRST_SECTION);
    expect(nextSection(LAST_SECTION)).toBe(LAST_SECTION);
  });

  it("maps a section to its step and falls back to step 1", () => {
    expect(stepIdForSection("concept-refinement")).toBe(3);
    expect(stepIdForSection("resource-allocation")).toBe(4);
    expect(stepIdForSection("unknown")).toBe(1);
  });

  it("finds section metadata by key", () => {
    expect(findSection("market-intelligence")?.label).toBe(
      "Market Intelligence"
    );
    expect(findSection("nope")).toBeUndefined();
  });
});
