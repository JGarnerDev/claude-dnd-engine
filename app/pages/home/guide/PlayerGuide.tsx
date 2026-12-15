// The player guide page, drawn with jeff-ui-native (react-native-web on the desktop):
// one PC's guide (meta/player-guides/<PC>.md) as tabs, one per `## ` section, each shown
// as cards of tappable plays (GuidePlays). A search box above the tabs finds plays across
// every section. On a wide window the PC's stats (GuideStats) and the guide's `## Notes`
// and `## Roleplay` sit in side columns: Abilities then Roleplay at the left, Skills then
// Notes at the right (one column holds both when the window is too narrow for two). The
// stat folds start open, the Notes and Roleplay panels folded. On a phone each group is
// folded above the search. Starred plays (favorites) are kept per PC in this browser,
// like the done to-dos. A PC picker when there are several guides (the caller keeps the
// pick in the URL); a notice when the PC file's level has moved past the guide's.

import { useState, type ReactNode } from "react";
import { ScrollView, useWindowDimensions, View } from "react-native";
import {
  Code,
  Column,
  Disclosure,
  EmptyState,
  Link,
  Notice,
  PageHeader,
  SearchInput,
  Select,
  Tabs,
  Text,
  ThemeProvider,
  themes,
  useDensity,
  useTheme,
} from "jeff-ui-native";
import {
  isBehind,
  isSessionsBehind,
  parseGuide,
  sessionsSince,
  type Guide,
  type GuideFile,
} from "../player/guide-file.js";
import { searchTree, searchWords, treeOf } from "../player/guide-items.js";
import { splitNotes } from "../player/guide-notes.js";
import { useStoredSet } from "../player/stored-set.js";
import { GuideNotes, ROLEPLAY_HUE } from "./GuideNotes.js";
import { onlyHit, SearchPlays, SectionPlays, type Opened } from "./GuidePlays.js";
import { GuideAbilities, GuideSkills } from "./GuideStats.js";

/** Window widths (px) where the side columns appear: one, then one each side. */
const ONE_SIDE_PX = 900;
const TWO_SIDES_PX = 1280;
const MAIN_MAX_PX = 860;
const SIDE_PX = 360;

function StaleNotice({ guide }: { guide: Guide }) {
  const levels = isBehind(guide);
  const sessions = isSessionsBehind(guide);
  if (!levels && !sessions) return null;
  const missed = sessionsSince(guide);
  return (
    <Notice tone="warn">
      <Text>
        {levels &&
          `${guide.pc} is level ${guide.pcLevel}, but this guide is for level ${guide.level}. `}
        {sessions &&
          `This guide was last checked at session ${guide.confirmed || "0"}, and ${guide.pc} has played ${missed.length} since (${missed.join(", ")}). `}
        Run <Code>{`/player-guide ${guide.pc}`}</Code> to refresh it.
      </Text>
    </Notice>
  );
}

function Side({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View accessibilityLabel={label} style={{ width: SIDE_PX, gap: 12 }}>
      {children}
    </View>
  );
}

function GuideBody({ guide, header }: { guide: Guide; header: ReactNode }) {
  const { width } = useWindowDimensions();
  const { space } = useDensity();
  const { sections, panels, roleplay } = splitNotes(guide.sections);
  const [tab, setTab] = useState(sections[0]?.slug ?? "");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Opened | null>(null);
  const done = useStoredSet(`player-guide/${guide.pc}/done`);
  const favs = useStoredSet(`player-guide/${guide.pc}/favs`);
  const tree = treeOf(sections);
  const section = tree.find((s) => s.slug === tab) ?? tree[0];
  const words = searchWords(query);
  // Tapping the open play again closes it.
  const tap = (o: Opened) => setOpen(open?.key === o.key ? null : o);
  const notes = <GuideNotes panels={panels} done={done} start="folded" />;
  const hooks = <GuideNotes panels={roleplay} done={done} hue={ROLEPLAY_HUE} start="folded" />;
  const hasStats = guide.stats !== null || guide.statsProblem !== null;
  const abilities = (
    <GuideAbilities
      pc={guide.pc}
      level={guide.pcLevel}
      stats={guide.stats}
      problem={guide.statsProblem}
    />
  );
  const skills = <GuideSkills pc={guide.pc} stats={guide.stats} />;
  const right = guide.stats !== null || panels.length > 0;
  const left = hasStats || roleplay.length > 0;
  const sides = !right && !left ? 0 : width >= TWO_SIDES_PX ? 2 : width >= ONE_SIDE_PX ? 1 : 0;

  const main = (
    <Column gap={3}>
      {header}
      <StaleNotice guide={guide} />
      {sides === 0 && hasStats && (
        <Disclosure title="Stats">
          <Column gap={3}>
            {abilities}
            {skills}
          </Column>
        </Disclosure>
      )}
      {sides === 0 && panels.length > 0 && (
        <Disclosure title="Notes">
          <Column gap={3}>{notes}</Column>
        </Disclosure>
      )}
      {sides === 0 && roleplay.length > 0 && (
        <Disclosure title="Roleplay">
          <Column gap={3}>{hooks}</Column>
        </Disclosure>
      )}
      {tree.length > 0 && (
        <SearchInput
          label="Find a play"
          placeholder="flyers, prone, heal…"
          value={query}
          onChange={(v) => {
            setQuery(v);
            // A search down to one play opens it.
            setOpen(onlyHit(searchTree(tree, searchWords(v))));
          }}
        />
      )}
      {words.length > 0 ? (
        <SearchPlays
          hits={searchTree(tree, words)}
          query={query}
          open={open}
          onTap={tap}
          favs={favs}
        />
      ) : (
        section && (
          <>
            <Tabs
              label="Guide sections"
              items={tree.map((s) => ({ value: s.slug, label: s.title }))}
              selected={section.slug}
              onPick={(v) => {
                if (!v) return;
                setTab(v);
                setOpen(null);
              }}
            />
            <SectionPlays section={section} open={open} onTap={tap} favs={favs} />
          </>
        )
      )}
    </Column>
  );

  if (sides === 0) return main;
  return (
    <View style={{ flexDirection: "row", gap: space[6], alignItems: "flex-start" }}>
      {sides === 2 && left && (
        <Side label="Abilities and roleplay">
          {abilities}
          {hooks}
        </Side>
      )}
      <View style={{ flex: 1, maxWidth: MAIN_MAX_PX }}>{main}</View>
      <Side label={sides === 2 ? "Skills and notes" : "Stats and notes"}>
        {sides === 1 && abilities}
        {skills}
        {notes}
        {sides === 1 && hooks}
      </Side>
    </View>
  );
}

export interface PlayerGuideProps {
  files: readonly GuideFile[];
  // The PC whose guide shows; left out (or unknown), the first guide's.
  pc?: string;
  onPick?: (pc: string) => void;
  /** Goes back to the campaign timeline. */
  onHome: () => void;
}

function Page({ children }: { children: ReactNode }) {
  const theme = useTheme();
  const { space } = useDensity();
  const { height } = useWindowDimensions();
  return (
    <ScrollView
      style={{ height, backgroundColor: theme.bg }}
      contentContainerStyle={{ padding: space[4], alignItems: "center" }}
    >
      <View style={{ width: "100%", maxWidth: MAIN_MAX_PX + 2 * (SIDE_PX + space[6]) }}>
        {children}
      </View>
    </ScrollView>
  );
}

export function PlayerGuide({ files, pc: picked, onPick = () => {}, onHome }: PlayerGuideProps) {
  const guides = files.map(parseGuide);
  const guide = guides.find((g) => g.pc === picked) ?? guides[0];
  const home = (
    <Link variant="button" onPress={onHome}>
      Timeline
    </Link>
  );

  return (
    <ThemeProvider theme={themes.ink} density="compact" form="auto">
      <Page>
        {guide ? (
          <GuideBody
            key={guide.pc}
            guide={guide}
            header={
              <PageHeader title={`${guide.pc} Player Guide`}>
                {guides.length > 1 && (
                  <Select
                    label="Character"
                    options={guides.map((g) => g.pc)}
                    value={guide.pc}
                    onChange={onPick}
                  />
                )}
                {home}
              </PageHeader>
            }
          />
        ) : (
          <Column gap={3}>
            <PageHeader title="Player guide">{home}</PageHeader>
            <EmptyState>
              <Text>
                No player guides yet. Run <Code>/player-guide</Code> to write one.
              </Text>
            </EmptyState>
          </Column>
        )}
      </Page>
    </ThemeProvider>
  );
}
