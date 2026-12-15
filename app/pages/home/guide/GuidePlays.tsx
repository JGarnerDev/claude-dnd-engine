// One guide section, or a search's hits, as cards of tappable plays (jeff-ui-native
// Tile). Tapping a play opens its text inside the card, under the tiles; tapping it
// again closes it. Only one play is open at a time. A section whose groups share the
// same leads (Strategies: Team / the PC) shows one big tile per group, opening all its
// lines. A play can be starred from its open text: favorites go first in their card (or
// divider run) with an amber ring, kept per PC in this browser.
// A card's spells sit under a Spells divider, one sublist per level from cantrips up.
// A spell's tile shows a C when it needs concentration; its open text spells out its
// level and concentration. Its detail opens with the rules; what upcasting does and the
// tip (when to use it) each get a line of their own. An item's sub-bullets show as a
// list under its detail.

import { View } from "react-native";
import {
  Badge,
  Card,
  Chip,
  Column,
  Heading,
  hues,
  List,
  Row,
  Text,
  Tile,
  useDensity,
  useTheme,
} from "jeff-ui-native";
import type { StoredSet } from "../player/stored-set.js";
import {
  byLevel,
  isParallel,
  levelTitle,
  type GroupHit,
  type GuideItem,
  type TreeSection,
} from "../player/guide-items.js";
import { InlineText } from "./InlineText.js";

/** What an open tile shows. */
export interface Opened {
  /** The tile that opened it: an item id, or a group's section/slug for a whole-group tile. */
  key: string;
  crumb: string;
  items: GuideItem[];
  /** The favorite key of the one play it shows, or absent when it can't be starred. */
  favKey?: string;
}

interface TileData {
  key: string;
  label: string;
  /** The spell marks on the tile, or absent for a play that isn't a spell. */
  spell?: GuideItem;
  fav?: boolean;
  opens: Opened;
}

const CONCENTRATION_HUE = hues.plum;
const LEVEL_HUE = hues.sky;
const FAV_HUE = hues.amber;

function levelName(level: string): string {
  return level === "cantrip" ? "cantrip" : `${level} level`;
}

interface OpenProps {
  open: Opened | null;
  onTap: (o: Opened) => void;
  /** The PC's favorite plays, by favKey. */
  favs: StoredSet;
}

function OpenText({ opened, favs }: { opened: Opened; favs: StoredSet }) {
  const theme = useTheme();
  const { space } = useDensity();
  const { favKey } = opened;
  return (
    <View
      style={{
        borderLeftWidth: 3,
        borderLeftColor: theme.accent,
        paddingLeft: space[3],
        paddingVertical: space[1],
        gap: space[2],
      }}
    >
      <Row gap={2} justify="between" align="center">
        <Text size="sm" tone="muted">
          {opened.crumb}
        </Text>
        {!!favKey && (
          <Chip
            label={favs.has(favKey) ? "★ Favorite" : "☆ Favorite"}
            pressed={favs.has(favKey)}
            onToggle={(on) => favs.set(favKey, on)}
            hue={FAV_HUE}
          />
        )}
      </Row>
      {opened.items.map((i) => (
        <Column key={i.id} gap={1}>
          {(i.level || i.concentration) && (
            <Row gap={1}>
              {!!i.level && <Badge hue={LEVEL_HUE}>{levelName(i.level)}</Badge>}
              {i.concentration && <Badge hue={CONCENTRATION_HUE}>concentration</Badge>}
            </Row>
          )}
          <Text>
            {!!i.lead && <Text weight="bold">{i.lead}: </Text>}
            <InlineText md={i.detail} />
          </Text>
          {i.bullets.length > 0 && (
            <List>
              {i.bullets.map((b, n) => (
                <Text key={n}>
                  <InlineText md={b} />
                </Text>
              ))}
            </List>
          )}
          {!!i.upcast && (
            <Text>
              <Text weight="bold">Upcast: </Text>
              <InlineText md={i.upcast} />
            </Text>
          )}
          {!!i.tip && (
            <Text tone="muted">
              <Text weight="bold">Tip: </Text>
              <InlineText md={i.tip} />
            </Text>
          )}
        </Column>
      ))}
    </View>
  );
}

function Tiles({
  tiles,
  big = false,
  open,
  onTap,
  favs,
}: { tiles: TileData[]; big?: boolean } & OpenProps) {
  const mine = tiles.some((t) => t.key === open?.key);
  return (
    <>
      <Row gap={2} wrap>
        {tiles.map((t) => (
          <Tile
            key={t.key}
            label={t.label}
            size={big ? "lg" : "md"}
            open={t.key === open?.key}
            mark={t.fav ? FAV_HUE : undefined}
            onPress={() => onTap(t.opens)}
            aside={
              t.spell?.concentration ? (
                <Badge hue={CONCENTRATION_HUE} size="sm" label="Needs concentration">
                  C
                </Badge>
              ) : undefined
            }
          />
        ))}
      </Row>
      {mine && open && <OpenText opened={open} favs={favs} />}
    </>
  );
}

/** Consecutive items under the same `#### ` divider, in order. */
function runsByPart(items: readonly GuideItem[]): { part: string | null; items: GuideItem[] }[] {
  const runs: { part: string | null; items: GuideItem[] }[] = [];
  for (const i of items) {
    const last = runs[runs.length - 1];
    if (last && last.part === i.part) last.items.push(i);
    else runs.push({ part: i.part, items: [i] });
  }
  return runs;
}

/** The items with favorites first, each side keeping guide order. */
function favoritesFirst(items: readonly GuideItem[], favs: StoredSet): GuideItem[] {
  return [...items.filter((i) => favs.has(i.favKey)), ...items.filter((i) => !favs.has(i.favKey))];
}

function Divider({ children }: { children: string }) {
  return (
    <Heading level={4} variant="eyebrow">
      {children}
    </Heading>
  );
}

/** A group's card: its note, a tile per play with a lead, and lead-less lines as plain text. */
function GroupCard({ hit, title, ...p }: { hit: GroupHit; title: string } & OpenProps) {
  const crumb = `${hit.section} › ${hit.group.title}`;
  const plays = hit.items.filter((i) => i.lead);
  const lines = hit.items.filter((i) => !i.lead);
  const tilesOf = (items: readonly GuideItem[]): TileData[] =>
    favoritesFirst(items, p.favs).map((i) => ({
      key: i.id,
      label: i.lead ?? "",
      spell: i,
      fav: p.favs.has(i.favKey),
      opens: { key: i.id, crumb, items: [i], favKey: i.favKey },
    }));
  return (
    <Card title={title} actions={<Badge>{String(hit.items.length)}</Badge>}>
      <Column gap={3}>
        {!!hit.group.note && (
          <Text tone="muted">
            <InlineText md={hit.group.note} />
          </Text>
        )}
        {runsByPart(plays).map((run) => {
          const { others, levels } = byLevel(run.items);
          return (
            <Column key={run.items[0].id} gap={2}>
              {!!run.part && <Divider>{run.part}</Divider>}
              {others.length > 0 && <Tiles tiles={tilesOf(others)} {...p} />}
              {levels.length > 0 && (
                <Column gap={2}>
                  <Divider>Spells</Divider>
                  {levels.map((l) => (
                    <Column key={l.level} gap={1}>
                      <Text size="sm" tone="muted">
                        {levelTitle(l.level)}
                      </Text>
                      <Tiles tiles={tilesOf(l.items)} {...p} />
                    </Column>
                  ))}
                </Column>
              )}
            </Column>
          );
        })}
        {lines.length > 0 && (
          <List>
            {lines.map((i) => (
              <Text key={i.id}>
                <InlineText md={i.detail} />
              </Text>
            ))}
          </List>
        )}
      </Column>
    </Card>
  );
}

function ParallelCard({ section, ...p }: { section: TreeSection } & OpenProps) {
  return (
    <Card title={`${section.title}: pick one`}>
      <Column gap={3}>
        <Tiles
          big
          tiles={section.groups.map((g) => {
            const key = `${section.slug}/${g.slug}`;
            return { key, label: g.title, opens: { key, crumb: section.title, items: g.items } };
          })}
          {...p}
        />
      </Column>
    </Card>
  );
}

/** One section of the guide, as the page shows it under its tab. */
export function SectionPlays({ section, ...p }: { section: TreeSection } & OpenProps) {
  if (isParallel(section.groups)) return <ParallelCard section={section} {...p} />;
  return section.groups.map((g) => (
    <GroupCard
      key={g.slug}
      hit={{ section: section.title, group: g, items: g.items }}
      title={g.title}
      {...p}
    />
  ));
}

/**
 * The play a search should open by itself: its only hit, when there is exactly one and it
 * is a tile (a lead-less line already shows its text). Otherwise null.
 */
export function onlyHit(hits: readonly GroupHit[]): Opened | null {
  const [hit, ...rest] = hits;
  const item = hit?.items[0];
  if (!hit || rest.length > 0 || hit.items.length !== 1 || !item?.lead) return null;
  return {
    key: item.id,
    crumb: `${hit.section} › ${hit.group.title}`,
    items: [item],
    favKey: item.favKey,
  };
}

/** A search's hits across every section, each card titled with where it lives. */
export function SearchPlays({
  hits,
  query,
  ...p
}: { hits: GroupHit[]; query: string } & OpenProps) {
  if (hits.length === 0) return <Text tone="muted">Nothing matches “{query}”.</Text>;
  return hits.map((h) => (
    <GroupCard
      key={`${h.section}/${h.group.slug}`}
      hit={h}
      title={`${h.section} › ${h.group.title}`}
      {...p}
    />
  ));
}
