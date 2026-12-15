// Character-sheet arithmetic for the guide's stats.

/** "+3", "+0", "-1", as a character sheet writes them. */
export function signed(n: number): string {
  return n >= 0 ? `+${n}` : String(n);
}

/** The ability modifier of a score: 15 → +2, 8 → -1. */
export function abilityModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

/** The proficiency bonus at a character level: +2 at 1-4, +3 at 5-8 … +6 at 17-20. */
export function proficiencyBonus(level: number): number {
  return Math.ceil(level / 4) + 1;
}
