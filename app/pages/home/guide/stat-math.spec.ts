import { describe, expect, it } from "vitest";
import { abilityModifier, proficiencyBonus, signed } from "./stat-math.js";

describe("stat math", () => {
  it("signs modifiers as a sheet does", () => {
    expect([signed(3), signed(0), signed(-1)]).toEqual(["+3", "+0", "-1"]);
  });
  it("turns scores into modifiers", () => {
    expect([abilityModifier(15), abilityModifier(10), abilityModifier(8)]).toEqual([2, 0, -1]);
  });
  it("steps the proficiency bonus every four levels", () => {
    expect([1, 4, 5, 8, 17, 20].map(proficiencyBonus)).toEqual([2, 2, 3, 3, 6, 6]);
  });
});
