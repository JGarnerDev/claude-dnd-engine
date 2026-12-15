// The PC's stats from the PC file, as two folds that start open: Abilities (the six
// scores as a radar chart, then proficiency bonus, AC, spell save DC and spell attack
// (one pair per casting ability) and the six saves, proficient saves in the accent
// color) and Skills (a radar chart in sheet order, grouped by ability with a colored arc
// each; CON has no skills). A malformed PC file shows a warning in Abilities' place.
// Both charts use fixed scales (abilities 0–20, skills SKILL_MIN–SKILL_MAX), the same for
// every guide, so shapes compare across characters. Don't scale them per character (Jeff).

import {
  categorical,
  Column,
  Disclosure,
  Grid,
  Notice,
  RadarChart,
  Row,
  Stat,
  Text,
  type RadarGroup,
} from "jeff-ui-native";
import {
  ABILITY_KEYS,
  SKILLS,
  type AbilityKey,
  type PcStats,
  type Spellcasting,
} from "../player/guide-file.js";
import { abilityModifier, proficiencyBonus, signed } from "./stat-math.js";

/** The web's --ui-cat-n is categorical[n - 1]. */
const cat = (n: number) => categorical[n - 1].hex;

const SKILL_GROUPS: RadarGroup[] = [
  { key: "str", label: "STR", hue: cat(8) },
  { key: "dex", label: "DEX", hue: cat(3) },
  { key: "int", label: "INT", hue: cat(1) },
  { key: "wis", label: "WIS", hue: cat(4) },
  { key: "cha", label: "CHA", hue: cat(7) },
];

/** Skill modifiers below and above this sit at the chart's centre and rim. */
const SKILL_MIN = -2;
const SKILL_MAX = 12;

/** A score with its modifier, as the sheet shows it: "15 (+2)". */
function scoreText(score: number): string {
  return `${score} (${signed(abilityModifier(score))})`;
}

function label(key: AbilityKey): string {
  return key.toUpperCase();
}

/** True when the save adds the proficiency bonus to the ability modifier. */
function isProficientSave({ save, score, prof }: { save: number; score: number; prof: number }) {
  return save - abilityModifier(score) >= prof;
}

/**
 * The spell save DC and spell attack Stats. One casting ability reads "Spell DC" and
 * "Spell atk"; two or more name the ability in each label ("CHA DC", "WIS atk").
 */
function spellStats(spellcasting: Spellcasting[]) {
  const named = spellcasting.length > 1;
  return spellcasting.flatMap((s) => {
    const name = named ? label(s.ability) : "Spell";
    return [
      <Stat key={`${s.ability}-dc`} label={`${name} DC`} value={s.saveDc} />,
      <Stat key={`${s.ability}-atk`} label={`${name} atk`} value={signed(s.attack)} />,
    ];
  });
}

function SaveBlock({ stats, level }: { stats: PcStats; level: number | null }) {
  const prof = level === null ? null : proficiencyBonus(level);
  return (
    <Column gap={2}>
      <Row gap={3} wrap justify="between">
        {prof !== null && <Stat label="Prof" value={signed(prof)} />}
        <Stat label="AC" value={stats.ac} />
        {spellStats(stats.spellcasting)}
      </Row>
      <Column gap={1}>
        <Text size="xs" tone="muted">
          {prof !== null ? "Saves (proficient in color)" : "Saves"}
        </Text>
        <Grid columns={ABILITY_KEYS.length} gap={1}>
          {ABILITY_KEYS.map((k) => {
            const proficient =
              prof !== null &&
              isProficientSave({ save: stats.saves[k], score: stats.abilities[k], prof });
            return (
              <Stat
                key={k}
                label={label(k)}
                value={signed(stats.saves[k])}
                tone={proficient ? "accent" : "muted"}
              />
            );
          })}
        </Grid>
      </Column>
    </Column>
  );
}

/** The Abilities fold: score chart, then proficiency, AC, spellcasting and saves; or why it can't show. */
export function GuideAbilities({
  pc,
  level,
  stats,
  problem,
}: {
  pc: string;
  level: number | null;
  stats: PcStats | null;
  problem: string | null;
}) {
  if (problem !== null)
    return <Notice tone="warn">{`${pc}'s stats can't be shown: ${problem}.`}</Notice>;
  if (stats === null) return null;
  return (
    <Disclosure title="Abilities" open>
      <Column gap={3}>
        <RadarChart
          axes={ABILITY_KEYS.map((k) => ({ label: label(k), value: stats.abilities[k] }))}
          max={20}
          format={scoreText}
          label={`${pc}'s ability scores`}
        />
        <SaveBlock stats={stats} level={level} />
      </Column>
    </Disclosure>
  );
}

/** The Skills fold: the 18 skill modifiers, grouped by ability. */
export function GuideSkills({ pc, stats }: { pc: string; stats: PcStats | null }) {
  if (stats === null) return null;
  return (
    <Disclosure title="Skills" open>
      <RadarChart
        axes={SKILLS.map((s) => ({ label: s.label, value: stats.skills[s.key], group: s.ability }))}
        groups={SKILL_GROUPS}
        min={SKILL_MIN}
        max={SKILL_MAX}
        rings={SKILL_MAX - SKILL_MIN}
        format={signed}
        label={`${pc}'s skill modifiers`}
      />
    </Disclosure>
  );
}
