import { Persona } from "@/types";

export function blankPersona(overrides: Partial<Persona> = {}): Persona {
  return {
    id: "",
    name: "",
    category: "",
    demographic: "",
    lifestyles: "",
    behavioral: "",
    psychographic: "",
    personaPrompt: "",
    quote: "",
    age: "",
    gender: "",
    location: "",
    relationshipStatus: "",
    title: "",
    education: "",
    description: "",
    goals: [],
    motivations: [],
    documents: [],
    ...overrides,
  };
}

export const SEED_PERSONAS: Persona[] = [
  "Solo Living",
  "Entrepreneur",
  "Designer",
  "Developer",
  "Marketer",
].map((name, index) =>
  blankPersona({ id: `seed-${index + 1}`, name, category: name })
);

export function savePersona(
  personas: Persona[],
  persona: Persona,
  newId: () => string
): Persona[] {
  if (persona.id && personas.some((p) => p.id === persona.id)) {
    return personas.map((p) => (p.id === persona.id ? persona : p));
  }
  return [...personas, { ...persona, id: persona.id || newId() }];
}

export function removePersona(personas: Persona[], id: string): Persona[] {
  return personas.filter((p) => p.id !== id);
}
