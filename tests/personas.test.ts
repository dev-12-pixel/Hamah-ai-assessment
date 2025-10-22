import { describe, expect, it } from "vitest";
import {
  SEED_PERSONAS,
  blankPersona,
  removePersona,
  savePersona,
} from "@/lib/personas";

describe("personas", () => {
  it("seeds five named audiences with unique ids", () => {
    expect(SEED_PERSONAS.map((p) => p.name)).toEqual([
      "Solo Living",
      "Entrepreneur",
      "Designer",
      "Developer",
      "Marketer",
    ]);
    expect(new Set(SEED_PERSONAS.map((p) => p.id)).size).toBe(5);
  });

  it("adds a new persona with a generated id", () => {
    const draft = blankPersona({ name: "Night-shift nurse" });
    const result = savePersona(SEED_PERSONAS, draft, () => "new-1");
    expect(result).toHaveLength(6);
    expect(result[5]).toMatchObject({ id: "new-1", name: "Night-shift nurse" });
  });

  it("updates an existing persona in place", () => {
    const edited = { ...SEED_PERSONAS[1], quote: "Ship it." };
    const result = savePersona(SEED_PERSONAS, edited, () => "unused");
    expect(result).toHaveLength(5);
    expect(result[1].quote).toBe("Ship it.");
  });

  it("removes by id and leaves the others", () => {
    const result = removePersona(SEED_PERSONAS, SEED_PERSONAS[0].id);
    expect(result.map((p) => p.name)).not.toContain("Solo Living");
    expect(result).toHaveLength(4);
  });
});
