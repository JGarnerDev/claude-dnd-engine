---
name: "Iggy guide"
type: player-guide
pc: "Iggy"
player: "Jeff"
rules: "2024"
level: 5
class: "Bard 3 (College of Valor) / Paladin 2"
guide_confirmed: 35
---

```json play
{
  "hp": 40,
  "initiative": 2,
  "hitDice": [
    { "die": 8, "count": 3 },
    { "die": 10, "count": 2 }
  ],
  "slots": [4, 3],
  "pools": [
    { "id": "inspiration", "name": "Bardic Inspiration (d6)", "max": 4, "rest": "long" },
    { "id": "lay-on-hands", "name": "Lay on Hands", "max": 10, "rest": "long" },
    { "id": "lucky", "name": "Lucky", "max": 3, "rest": "long", "reroll": true },
    { "id": "free-smite", "name": "Free Divine Smite", "max": 1, "rest": "long" },
    { "id": "healing-hands", "name": "Healing Hands", "max": 1, "rest": "long" },
    { "id": "revelation", "name": "Celestial Revelation", "max": 1, "rest": "long" },
    { "id": "shazzam", "name": "Shazzam", "max": 1, "rest": "long" },
    { "id": "call", "name": "Oathcaller's call", "max": 1, "rest": "short" }
  ],
  "plays": [
    {
      "lead": "Attack",
      "name": "Oathcaller",
      "part": "action",
      "attack": { "bonus": 6, "melee": true },
      "roll": { "count": 1, "die": 8, "mod": 3, "kind": "damage", "type": "piercing" },
      "onHit": "Vex: advantage on your next attack against it, before the end of your next turn."
    },
    {
      "lead": "Attack",
      "name": "Heavy crossbow",
      "part": "action",
      "attack": { "bonus": 5, "melee": false },
      "roll": { "count": 1, "die": 10, "mod": 2, "kind": "damage", "type": "piercing" }
    },
    {
      "lead": "Dissonant Whispers",
      "part": "action",
      "roll": { "count": 3, "die": 6, "mod": 0, "kind": "damage", "type": "psychic", "perSlot": 1 },
      "note": "DC 15 WIS save, half on a success"
    },
    {
      "lead": "Heat Metal",
      "part": "action",
      "roll": { "count": 2, "die": 8, "mod": 0, "kind": "damage", "type": "fire", "perSlot": 1 }
    },
    {
      "lead": "Heat Metal",
      "name": "Heat Metal again",
      "part": "bonus",
      "repeats": true,
      "roll": { "count": 2, "die": 8, "mod": 0, "kind": "damage", "type": "fire", "perSlot": 1 }
    },
    {
      "lead": "Vicious Mockery",
      "part": "action",
      "roll": { "count": 2, "die": 6, "mod": 0, "kind": "damage", "type": "psychic" },
      "note": "DC 15 WIS save, nothing on a success"
    },
    {
      "lead": "Healing Hands (once per long rest)",
      "name": "Healing Hands",
      "part": "action",
      "pool": "healing-hands",
      "roll": { "count": 3, "die": 4, "mod": 0, "kind": "heal" }
    },
    {
      "lead": "Divine Smite",
      "part": "bonus",
      "afterMeleeHit": true,
      "freePool": "free-smite",
      "roll": { "count": 2, "die": 8, "mod": 0, "kind": "damage", "type": "radiant", "perSlot": 1 },
      "extra": { "label": "Fiend or undead", "count": 1 }
    },
    {
      "lead": "Searing Smite",
      "part": "bonus",
      "afterMeleeHit": true,
      "roll": { "count": 1, "die": 6, "mod": 0, "kind": "damage", "type": "fire", "perSlot": 1 },
      "effect": "Searing Smite: it burns at the start of each of its turns, then a CON save at the end ends it."
    },
    {
      "lead": "Bardic Inspiration (4 per long rest, d6)",
      "name": "Bardic Inspiration",
      "part": "bonus",
      "pool": "inspiration"
    },
    {
      "lead": "Lay on Hands (10-HP pool)",
      "name": "Lay on Hands",
      "part": "bonus",
      "pool": "lay-on-hands",
      "amount": true
    },
    {
      "lead": "Healing Word",
      "part": "bonus",
      "roll": { "count": 2, "die": 4, "mod": 4, "kind": "heal", "perSlot": 2 }
    },
    {
      "lead": "Celestial Revelation (once per long rest)",
      "name": "Celestial Revelation",
      "part": "bonus",
      "pool": "revelation",
      "effect": "Celestial Revelation (1 minute): once per turn, +3 damage to the first target you damage."
    },
    {
      "lead": "Oathcaller's call (once per short rest)",
      "name": "Oathcaller's call",
      "part": "bonus",
      "pool": "call",
      "note": "DC 15 WIS save, one enemy within 30 ft",
      "effect": "Oathcaller's call: until your next turn. If it attacks someone else, use Oathcaller's strike."
    },
    {
      "lead": "Opportunity attack",
      "part": "reaction",
      "attack": { "bonus": 6, "melee": true },
      "roll": { "count": 1, "die": 8, "mod": 3, "kind": "damage", "type": "piercing" },
      "onHit": "Vex: advantage on your next attack against it, before the end of your next turn."
    },
    {
      "lead": "Oathcaller's strike",
      "part": "reaction",
      "attack": { "bonus": 6, "melee": true },
      "roll": { "count": 1, "die": 8, "mod": 3, "kind": "damage", "type": "piercing" },
      "onHit": "Vex: advantage on your next attack against it, before the end of your next turn."
    },
    {
      "lead": "Shazzam (once per long rest)",
      "name": "Shazzam",
      "part": "free",
      "pool": "shazzam",
      "note": "A random ally heals 1 HP"
    },
    {
      "lead": "Lucky (3 points, back on a long rest)",
      "name": "Lucky",
      "part": "free",
      "pool": "lucky",
      "note": "For your own roll, tap Lucky on the result instead"
    }
  ],
  "items": [
    { "name": "Oathcaller", "count": 1, "note": "+1 rapier, Vex" },
    { "name": "Rapier", "count": 1 },
    { "name": "Silver shortsword", "count": 1 },
    { "name": "Dagger", "count": 1 },
    { "name": "Heavy crossbow", "count": 1 },
    { "name": "Light crossbow", "count": 1 },
    { "name": "Hand crossbow", "count": 1 },
    { "name": "Bolts", "count": 60 },
    { "name": "Hide armor", "count": 1 },
    { "name": "Shield", "count": 1 },
    { "name": "Healing potion", "count": 1 },
    { "name": "Holy water", "count": 1 },
    { "name": "Scroll of Protection from Poison", "count": 1 },
    { "name": "Vigor cabbage", "count": 2, "note": "Eat in a short rest: one extra hit die, free" },
    { "name": "The viol", "count": 1 },
    { "name": "Bespoke fur coat", "count": 1 },
    { "name": "Violin memory candle", "count": 1 },
    { "name": "Costume", "count": 2 },
    { "name": "Disguise kit", "count": 1 },
    { "name": "Thieves' tools", "count": 1 },
    { "name": "Deck of cards", "count": 1 },
    { "name": "Torch", "count": 1 },
    { "name": "Candle", "count": 5 },
    { "name": "Rations", "count": 1 },
    { "name": "Bedroll", "count": 1 },
    { "name": "Waterskin", "count": 1 },
    { "name": "Wine Wizard key", "count": 2, "note": "mk 1 and mk 2" },
    { "name": "Deed to the Durst House", "count": 1 },
    { "name": "Deed to a windmill", "count": 1 },
    { "name": "Signed will of the Durst parents", "count": 1 }
  ],
  "coins": { "gp": 131, "ep": 130, "sp": 409 }
}
```

## Turn

### Action

- **Attack:** make one weapon attack. Oathcaller (+1 rapier, finesse): +6 to hit, 1d8 + 3
  piercing. **Vex:** when you hit and deal damage, you have advantage on your next attack roll
  against that creature before the end of your next turn. Heavy crossbow (ammunition, heavy,
  loading, two-handed): +5 to hit, 1d10 + 2 piercing, range 100/400 ft. Kusarigama (finesse,
  reach 10 ft): +5 to hit, 1d4 + 2 slashing. **Topple:** on a hit, the target makes a DC 13 CON
  save or falls prone. Tip: Oathcaller is your default, and Vex sets up the next swing. Use the
  chain to smite from 10 ft or to drop a target for your front line: prone gives allies within
  5 ft advantage, but your next swing from 10 ft has disadvantage.
- **Bless (1st, concentration):** action, range 30 ft, up to 3 creatures, 1 minute. Each target
  adds 1d4 to its attack rolls and saving throws while the spell lasts. Tip: the best first-round
  spell in a long fight. Upcast: +1 creature per slot level above 1st (4 with a 2nd).
- **Faerie Fire (1st, concentration):** action, range 60 ft, a 20 ft cube, 1 minute. Each
  creature in the cube makes a DEX save; on a failure it sheds dim light in 10 ft, can't benefit
  from being Invisible, and attack rolls against it have advantage. Objects in the cube glow too.
  Tip: cast it on a cluster, or on anything that turns invisible. Upcast: nothing more, so use a
  1st.
- **Command (1st):** action, range 60 ft, one creature that can hear you. It makes a WIS save; on
  a failure it follows a one-word command on its next turn: *Approach* (moves to you by the
  shortest route and ends its turn within 5 ft), *Drop* (drops what it holds), *Flee* (moves away
  from you as far as it can), *Grovel* (falls prone and ends its turn) or *Halt* (doesn't move and
  takes no action or bonus action). Tip: *Grovel* drops a flyer, *Drop* disarms, *Halt* wastes a
  turn. Upcast: +1 creature per slot level above 1st, all within 30 ft of each other (2 with a
  2nd).
- **Charm Person (1st):** action, range 30 ft, one humanoid, 1 hour. It makes a WIS save, with
  advantage if you or your allies are fighting it. On a failure it is Charmed and treats you as a
  friendly acquaintance. The spell ends early if you or an ally damages it, and it knows it was
  charmed when the spell ends. Tip: use it to talk past someone, not to make a friend. Upcast: +1
  creature per slot level above 1st, within 30 ft of each other (2 with a 2nd).
- **Dissonant Whispers (1st):** action, range 60 ft, one creature that can hear you. It makes a
  WIS save: on a failure it takes 3d6 psychic and must use its reaction, if it has one, to move as
  far from you as its speed allows (not into obviously dangerous ground); on a success, half
  damage and no move. Tip: it runs past your allies, and they get opportunity attacks. Upcast:
  +1d6 per slot level above 1st (4d6 with a 2nd).
- **Heat Metal (2nd, concentration):** action, range 60 ft, one manufactured metal object you can
  see (armor, a weapon), 1 minute. Whoever touches or wears it takes 2d8 fire, no attack roll. If
  they hold it, they make a CON save or drop it if they can; if they keep it, they have
  disadvantage on attacks and ability checks until the start of your next turn. On later turns, a
  bonus action repeats the damage. Tip: wreck one enemy in metal armor or with a metal weapon, and
  it leaves your action free. Upcast: +1d8 per slot level above 2nd (3d8 with a 3rd, once you
  have them).
- **Vicious Mockery (cantrip):** action, range 60 ft, one creature that can hear you. It makes a
  WIS save; on a failure it takes 2d6 psychic and has disadvantage on its next attack roll before
  the end of its next turn. Tip: no slot, so it's your ranged default when you won't close.
  Upcast: a cantrip can't be; it grows with your level instead (3d6 at level 11).
- **Minor Illusion (cantrip):** action, range 30 ft, 1 minute. Make a sound (a whisper to a
  scream, a voice, footsteps) or a still image of an object no bigger than a 5 ft cube; not both.
  Touching the image shows it's fake. A creature can take the Study action and make an
  Investigation check against your DC 15 to see through either. Tip: an image is cover to hide
  behind; a voice or footsteps pull guards away. Upcast: a cantrip can't be.
- **Light (cantrip):** action, touch an object no bigger than 5 ft across, 1 hour. It sheds bright
  light in 20 ft and dim light 20 ft more. If a hostile creature holds or wears the object, it
  makes a DEX save to avoid it. No concentration. Upcast: a cantrip can't be.
- **Healing Hands (once per long rest):** Magic action, touch a creature, and it regains 3d4 HP
  (one d4 per proficiency bonus). Not a spell, so no slot. Tip: save it for when Lay on Hands is
  empty.

#### Any creature can

- **Dash:** extra movement equal to your speed this turn. Tip: 60 ft to reach a downed ally.
- **Disengage:** your movement provokes no opportunity attacks for the rest of the turn. Tip: get
  back to ODB or Halsby through a crowd.
- **Dodge:** until the start of your next turn, attacks on you have disadvantage if you can see
  the attacker, and you have advantage on DEX saves. You lose it if you're Incapacitated or your
  speed drops to 0. Tip: when you've called an enemy with Oathcaller and want to soak its hits.
- **Help:** give one ally advantage on their next ability check for a task you could help with,
  or on their next attack roll against an enemy within 5 ft of you, before the start of your next
  turn.
- **Hide:** heavily obscured or behind three-quarters or total cover, out of any enemy's line of
  sight, make a DC 15 DEX (Stealth) check. On a success you're Invisible until you attack, make
  noise louder than a whisper, cast a spell with a verbal component, or an enemy finds you. Tip:
  rarely your job.
- **Influence:** try to talk a creature into something, out of combat or in it: a CHA check
  (Deception, Intimidation, Performance or Persuasion) or a WIS (Animal Handling) check, and the
  DM sets how willing it is.
- **Magic:** cast a spell with a casting time of an action, use a magic item that needs an action,
  or use a feature that says Magic action (Healing Hands).
- **Ready (hold your action):** name a trigger and the action you'll take. When it happens, you
  take that action with your reaction, or ignore it. A readied spell is cast now and held with
  concentration until it's released; if the trigger never comes, the slot is still spent.
- **Search / Study:** Search is a WIS check (Insight, Medicine, Perception or Survival) to notice
  something. Study is an INT check (Arcana, History, Investigation, Nature or Religion) to recall
  or work something out.
- **Utilize:** use a nonmagical object that takes an action (pull a lever, drink a potion
  yourself).
- **Grapple or shove:** one of your Attack action's attacks becomes an Unarmed Strike against a
  creature no more than one size larger, within 5 ft. It makes a STR or DEX save (its choice), DC
  8 + your STR modifier + 3. On a failure: grappled (speed 0 until it escapes), or pushed 5 ft
  away, or knocked prone (your choice).

### Bonus action (only one per turn)

- **Divine Smite (1st):** bonus action, cast right after you hit a target with a melee weapon or
  an Unarmed Strike. The target takes an extra 2d8 radiant, +1d8 if it's a fiend or undead. You
  get one cast without a slot per long rest (Paladin's Smite). Tip: save it for crits and for
  finishing blows. Upcast: +1d8 per slot level above 1st (3d8, 4d8 against undead, with a 2nd).
- **Searing Smite (1st):** bonus action, cast right after you hit with a melee weapon or an
  Unarmed Strike, 1 minute, no concentration. The target takes an extra 1d6 fire, then 1d6 fire at
  the start of each of its turns. It makes a CON save at the end of each of its turns, and a
  success ends the spell. Tip: same slot as Divine Smite, so use it only when the fight will go
  long. Upcast: both the hit and the burn get +1d6 per slot level above 1st.
- **Bardic Inspiration (4 per long rest, d6):** bonus action, one other creature within 60 ft who
  can see or hear you gets a d6 for 1 hour. Once, after it fails a d20 test (attack, check or
  save), it can roll the die and add it, maybe turning the fail into a success. Valor: it can
  instead add the die to a weapon's damage after a hit, or use its reaction to add it to its AC
  against one attack. Tip: give it before the enemy's turn, so the AC use is ready.
- **Lay on Hands (10-HP pool):** bonus action, touch a creature and restore any number of HP from
  the pool. Spend 5 from it to remove the Poisoned condition instead. The pool refills on a long
  rest. Tip: no slot and not a spell, so it doesn't count against the one-slot-per-turn rule.
- **Healing Word (1st):** bonus action, range 60 ft, one creature you can see regains 2d4 + 4 HP
  (your CHA). Tip: how you get someone up from across the room. Upcast: +2d4 per slot level above
  1st (4d4 + 4 with a 2nd).
- **Celestial Revelation (once per long rest):** bonus action, transform for 1 minute (10
  rounds) in one of three forms. Every form: once per turn, the first target you damage with an
  attack or a spell takes +3 extra damage.
  - **Heavenly Wings:** the +3 is radiant, and you get a fly speed equal to your speed.
  - **Inner Radiance:** the +3 is radiant. Also, at the end of your turn, everyone within 10 ft
    takes 3 radiant, allies too. So an enemy you hit and stay next to takes 6 extra a round.
  - **Necrotic Shroud:** the +3 is necrotic, and when you transform, creatures you choose within
    10 ft make a DC 15 CHA save or are Frightened of you until the end of your next turn. Tip: it
    costs the turn's bonus action, so no Smite that turn; use it round one of a long fight.
    Radiance burns allies too: keep Bosco (2 HP) and anyone low out of 10 ft, or pick Wings.
- **Oathcaller's call (once per short rest):** one enemy within 30 ft makes a WIS save. On a
  failure it has disadvantage attacking anyone but you until your next turn, and if it attacks
  someone else anyway, you get a reaction attack (Oathcaller's strike). Tip: call the enemy that's
  going for ODB or Halsby.

### Reaction

- **Opportunity attack:** when a creature you can see leaves your reach (5 ft with Oathcaller, 10
  ft with the chain), make one melee attack against it with your reaction. Teleporting or being
  moved without using its own movement doesn't provoke.
- **Oathcaller's strike:** when the enemy you called with Oathcaller attacks someone else, make one
  melee attack against it (Oathcaller, 1d8 + DEX + 1). Tip: it's not your turn, so you can't Smite
  (that's a bonus action).
- Your allies' Inspiration reactions use *their* reactions, not yours. Give the die before the
  enemy's turn.

### Movement

- Stand between the enemy and ODB or Halsby. Your AC is 17 and they're the party's lowest.
- Stay within 10 ft of Luci when she lights up (see Combos): you resist radiant damage, so you're
  the one ally who can.
- Move before you attack when an enemy is prone. Melee attacks on a prone enemy from within 5 ft
  have advantage.

### Free (no action)

- **Shazzam (once per long rest):** say the word and a random ally heals 1 HP. The first time
  you say it each day, it fires, meant or not. Tip: make a show of it.
- **Talk:** brief words or a shouted warning or plan, on your turn or off it.
- **One object:** interact with one object for free on your turn, as part of moving or acting:
  draw or sheathe a weapon, open a door, pick something up. A second one costs your action
  (Utilize).
- **Drop it:** let go of something you're holding. No action.
- **Drop prone:** fall prone at no cost in movement. Standing up costs half your speed.
- **Lucky (3 points, back on a long rest):** when you roll a d20 for a test, spend a point to give
  that roll advantage. When a creature rolls an attack against you, spend a point to give it
  disadvantage. No action, even on an enemy's turn.

## Combos

### On your own

- **Big hit:** Attack, and on the hit Divine Smite with a 2nd-level slot (3d8, 4d8 against undead)
  plus Celestial Revelation's +3 if you've transformed. Spend a Lucky point on the attack roll.
  Best on a Vex turn: advantage doubles your crit chance, and a crit doubles the smite dice.
- **Wall:** Oathcaller's call (bonus action), then Attack. The enemy hits you or takes your
  reaction strike. A hit with either sets up Vex, so your next turn's attack has advantage.
- **First round of a long fight:** Bless (action) and Inspiration on the ally with the biggest
  hits, Shaw or ODB.
- **Pick-up:** Lay on Hands on the downed ally, then Bless or Attack. Use Healing Word only when
  they're out of reach, and then your action has to be an attack or a cantrip.

### With Shaw

- **Topple and smite:** Shaw's Flurry topples the target (Open Hand). Then you attack with
  advantage and Smite.
- **Hold it down:** Shaw grapples a runner or a caster, and you call it with Oathcaller so it
  can't hurt anyone else.
- **Faerie Fire for Shaw:** he makes four attacks with Flurry, and advantage on all of them is
  worth more to him than to anyone.
- **Whispers into Shaw:** Dissonant Whispers makes the enemy run past Shaw, who gets an
  opportunity attack.

### With ODB

- **Hold Person, then smite (concentration):** a paralyzed creature takes a critical hit from
  any melee hit within 5 ft. A crit doubles the Smite dice: 2nd-level Divine Smite goes from 3d8
  to 6d8. It only works on humanoids. Upcast: +1 humanoid per slot level above 2nd.
- **Hideous Laughter (concentration):** the target falls prone and can't act. Melee advantage
  again. Upcast: +1 creature per slot level above 1st.
- **Shatter:** 3d6 thunder in a 10 ft sphere, and it hits allies. Step out of the middle
  before ODB casts. Upcast: +1d6 per slot level above 2nd.
- **Guard him:** ODB has the fewest HP in the party. Call the enemy who's closing on him.

### With Halsby

- **Bless and Bane (concentration):** Bless your side, Halsby Banes theirs. Both are
  concentration, yours and his. Every roll moves by a d4 both ways. Upcast: each takes +1
  creature per slot level above 1st.
- **Darkness (concentration):** Halsby sees through his own Darkness, and you don't. Stay out
  of it unless the enemy relies on sight more than you do. Upcast: nothing more.
- **Pass without Trace (concentration):** +10 Stealth for the party. Open the fight with a
  surprise hit and Smite. Upcast: nothing more.
- **His AC is 12:** he's your best target for a Valor Inspiration die (added to AC as a reaction)
  and for the Oathcaller call.

### With Luci

- **Radiant Consumption:** her light burns everyone within 10 ft, allies too. You both resist
  radiant, so you fight beside her while Shaw, ODB and Halsby keep back.
- **Two healers:** you both have Healing Hands and she has Spare the Dying. Agree who picks up
  whom, so you don't spend two turns on the same downed ally.

## Strategies

### Flyers

- **Team:** Halsby's Gust of Wind (concentration) pushes them back; ODB and Halsby hit them with ranged spells.
  Shaw grapples anything that lands.
- **Iggy:** Command *Grovel*: a flying creature knocked prone falls. Or Faerie Fire so the ranged
  attackers hit, or your heavy crossbow. If it's a long fight, Celestial Revelation's wings put you
  in the air with them.

### Spellcasters

- **Team:** close in fast. Damage breaks their concentration. Shaw's Stunning Strike shuts a
  caster down for a turn. ODB's gnome blood gives him advantage on INT, WIS and CHA saves.
- **Iggy:** Bless and Inspiration both work on failed **saves**, so cast Bless before the caster's
  big spell. Vicious Mockery and Dissonant Whispers attack the caster's weak saves (WIS). The
  Oathcaller call doesn't stop spells, only attacks.

### Tanks (high AC, lots of HP)

- **Team:** use saves, not attack rolls: ODB's Hold Person and Hideous Laughter, your Command.
  Topple it so attacks get advantage, and let everyone dig in.
- **Iggy:** Heat Metal if it wears metal armor: damage every turn, no attack roll. Faerie Fire for
  everyone's advantage. Call it with Oathcaller to keep its hits on your AC 17.

### Swarms and hordes

- **Team:** fight at a door or a choke point. ODB's Shatter and Halsby's Ice Knife or Dragon's
  Breath hit groups. Luci's Radiant Consumption burns everything next to her.
- **Iggy:** hold the choke point next to Luci, where her light can't hurt you. Save your slots:
  attack and use Vicious Mockery, and keep Lay on Hands for the ally who falls.

### Undead and fiends

- **Team:** radiant damage is your weapon here. You and Luci both resist necrotic. Holy water
  hurts both undead and fiends.
- **Iggy:** Divine Smite gets +1d8 against them. Celestial Revelation adds +3 radiant on top. Charms,
  Hold Person and Hideous Laughter often fail on undead (no mind, not humanoid). Read what it is
  before you spend a slot. The silver shortsword is for creatures that resist anything that isn't
  silver.

### Invisible or hidden enemies

- **Team:** Halsby's Blindsight finds anything within 10 ft. Ready actions on where it will
  appear.
- **Iggy:** Faerie Fire outlines invisible creatures, and their glow cancels their advantage.

### Grapplers and brutes

- **Team:** Shaw counters a grapple best. Keep ODB and Halsby out of its reach.
- **Iggy:** Vicious Mockery gives its next attack disadvantage.
  Spend Lucky to give its big hit disadvantage. Call it with Oathcaller, so it fights you, not the
  casters.

## Build

### Where you are (level 5)

- Bard 3 (Valor) / Paladin 2. Proficiency +3, spell save DC 15, spell attack +7.
- AC 17: hide armor 12, DEX +2, shield +2 and the Defense fighting style +1 (only while you
  wear armor).
- Slots: 4 × 1st, 3 × 2nd. Under 2024 rules the paladin's half levels round **up** for
  multiclass slots: 3 bard + 1 paladin makes you a level-4 caster.
- Jeff's plan (2026-10-13) is to stop at Paladin 2 and keep levelling bard.

### Path A: bard from here (Jeff's plan)

- **Level 6 (Bard 4):** ASI or a feat. Slots 4/3/2.
- **Level 7 (Bard 5):** Font of Inspiration (Inspiration comes back on a short rest), the die
  becomes a d8, 3rd-level bard spells. Slots 4/3/3.
- **Level 8 (Bard 6):** Extra Attack, and Valor lets you swap one of the attacks for a cantrip.
  Slots 4/3/3/1.
- **Level 9 (Bard 7):** Countercharm. Slots 4/3/3/2.
- **Level 10 (Bard 8):** ASI or a feat. Slots 4/3/3/3/1.

### Path B: more paladin

- **Level 6 (Paladin 3):** an Oath and Channel Divinity. Slots 4/3/2.
- **Level 7 (Paladin 4):** ASI or a feat. Slots 4/3/2.
- **Level 8 (Paladin 5):** Extra Attack (the same level as path A), and Find Steed always
  prepared. Slots 4/3/3.
- **Level 9 (Paladin 6):** **Aura of Protection:** you and allies within 10 ft add your CHA
  modifier (+4) to every save. It's the strongest single feature on either path.
- **Path B delays Font of Inspiration:** you keep a long-rest Inspiration pool and d6 dice
  longer.

### The fork, in short

- **Path A** (bard): more Inspiration, more and bigger spells, the better support role.
- **Path B** (paladin): Aura of Protection, more Lay on Hands, an Oath, the better frontliner.
- Both get Extra Attack at level 8. Higher-level slots make Divine Smite bigger on either path.

### Feat picks for the ASI

- **CHA to 20:** spell DC and spell attack +1, a fifth Inspiration use. The safe pick.
- **War Caster:** +1 CHA (to 19), advantage on concentration saves, so Bless and Heat Metal last
  in melee. Good for how you fight.
- **Resilient (CON):** +1 CON (to 16) and proficiency on concentration saves. Slower to pay off than War Caster, but
  it lasts.

## Notes

### To do

- **Get a kusarigama:** you have Kusarigama mastery (Topple) but don't carry one. It's homebrew
  (a whip with Topple in place of Slow), so ask the DM to approve it first.
- **At level 6 (Bard 4), choose a feat:** not yet, you're level 5. CHA to 20, War Caster or
  Resilient (CON). See Build.

### Remember

- **One slot per turn.** If you spend a slot on your turn (Smite, Healing Word), you can't cast
  another spell with a slot that turn. A cantrip is still fine. So it's **Bless *or* Healing Word,
  never both in one turn**. Bless plus Lay on Hands works.
- **One concentration spell at a time:** Bless, Faerie Fire and Heat Metal all need it. Taking
  damage forces a CON save.
- **Lucky (3 points):** spend one to give your own d20 advantage, or to give an attack roll against
  you disadvantage. Save one for the attack you plan to Smite on.

### Currently

- **Where:**
  - Sinto, a pilgrim town under a wall of blue ice, at the Deorum Ostium.
  - Afternoon, at Beta's Bakery, with a horse-shaped hole in the door.
- **Just done:**
  - Toured Sinto: the infirmary, the knowledge bank, Malingo's, the temples, Jericho's Candles,
    Preem's greenhouse, the bakery.
  - Traded your old leather armor and the goblin-legs story to Malingo for a fur coat.
  - Major Tom spoke English all along. He left with the Unimportant Human as "the Oat Bearers".
- **Next:**
  - Malingo delivers the coats to the inn tonight.
  - Halsby plans to go to Apolline's evening meeting for the bereaved.
  - Go north into the Deorum Ostium, to the Buckle.
  - Bring Cal's box of letters to the Matron there.
  - Ask at the Buckle about Preem's missing seed package. You shook on it.
- **Sinto's rules:**
  - People pay with secrets, not gold. Your gold is worthless here.
  - Real money is pearls, then shards, then dust, cut from keening glass.
  - Lying is a serious crime. Ebling Miz, the owlin librarian, can tell when you lie.
- **Free stay:**
  - Free beds, meals and drinks at the Wet Ember and Cockle, run by Cal Mooney.
  - You invited Malingo and Kassoon to your shows there.
- **You have:**
  - Le Marchand's journal: a map of the caves north. Keep it secret.
  - Shadwell marked it: avoid the crevasse route, and "always go right, like the river".
  - A candle from Jericho: while it burns, you remember your violin. The memory fades when it goes
    out.
  - 2 vigor cabbages: eat one in a short rest to roll one extra hit die.
  - 4 oat cookies from Beta.
  - The ship's rope.
  - Bosco knows "Hide".
- **Your mysteries:**
  - What was the strange note you heard when the sky cracked?
  - Someone in Ashford sent word about you. Who?
  - Why did the Lioness's fire stop during your song?
  - What language did you speak when you healed Halsby?
  - Dip said a flame went inside you. What did that mean?
- **The party's mysteries:**
  - Cho'Cola heard something digging deep underground. What is it?
  - Why did the Matron stop writing?
  - What's in Shaw's new white letter?
  - Who is "Skulker", and why hasn't Malingo seen him?
  - Ebling Miz wants the first name of the one "draped in shadows". Whose?
  - What cracked in the sky and scared off the kraken?
  - What is the green light under the ice?
  - Pel Arno says "the beams of the world" are groaning. What does that mean?
  - Who is the scholar in the red hat who said you were coming?
  - Bane's ledger is still unopened. Who is Harrow Bane?

## Roleplay

### Your tells

- **Name a hero on the spot:** hand an ally a heroic title the moment they earn it ("I think I see
  right here a hero now", as with Shaw).
- **Whisper the names:** say one to three Threnai names under your breath while tuning. If anyone
  asks: "Feels important I say them."
- **Hum into silence:** when a room goes quiet, fill it.
- **Hesitate at revivals:** "Make sure they're… truly back."
- **Fix small things:** straighten a crooked sign or pick up a dropped page without a word.

### Shaw

- **Meet his eyes:** kneel or sit to talk to him. Never joke about his height.
- **Soldier to soldier:** you were city guard, so swap war stories and keep it straight talk.
- **Ask what's north:** ask him what he's walking north for, and listen.

### ODB

- **Tale and song:** he has a tale for every occasion and you have a song. Turn his tale into a
  verse on the spot.
- **Keep the record:** his journal matters to him. Offer to put his deeds into a song, so you both
  keep the record.
- **Be his wall:** he leaps to the front, so step up beside him.
- **Your shadow:** it has moved wrong since his ritual saved you (Session 10). Something only the
  two of you share; bring it up.
- **Truly back?** You brought him up from 0 HP (Session 35). Check on him after.
- **Warren O'Ghibli Buffett:** the running joke still lands.

### Halsby

- **You shook his hand first** (Session 30). You can lean on that.
- **Numbers, not feelings:** he wants figures. Answer him with a number, or with a name.
- **No first name:** he never gives one. You're a man of names, so offer him a title instead.
- **Argue endings:** "every story must end" against "nothing is unthinkable". Good campfire talk.

### Luci

- **The act:** you play while she dances (Sessions 1, 30, 31). Offer it whenever there's a crowd.
- **The Lightbearers!** Take up her name for the party and write it a marching song.
- **Fellow Aasimar:** compare notes on your guides and on being Aasimar.
- **The wings:** she egged you to flash them for Jory. Let her talk you into it once.
- **The ford:** ask her what she saw there.

### Bosco

- **He knows "Sit."** Use it.
- **For Bosco!** The crowd moment, and your ballad about him. Reprise it.
- **He reads people:** he holds grudges and judges well. Watch who he avoids.
