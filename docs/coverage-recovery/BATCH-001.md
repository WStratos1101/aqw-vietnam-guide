# BATCH-001 — Farming item recovery

**Checkpoint: PARTIAL.** This batch updated six canonical Farming item records and verified six exact Wiki-linked local images. No fresh `coverage-v1` `coverage-all.json` could be generated: the repository has no generator for that schema. The supplied before snapshot is not an after audit, so the 61 target rows remain `NOT_AUDITED` in `BATCH-001-evidence.csv`; no coverage delta or completion is claimed.

## Scope and supplied baseline

The exact target list is from `targets/BATCH_001_TARGETS.csv` in the recovery pack. Baseline: 61 checks, 17 missing, 34 in progress, 10 complete, 0 not applicable.

| ID | Item | Checks | Baseline missing / in progress / complete | Result |
|---|---|---:|---:|---|
| `nightmare-carnax-s-guardians` | Nightmare Carnax's Guardians | 10 | 3 / 6 / 1 | PARTIAL |
| `hollowborn-reaper-s-scythe` | Hollowborn Reaper's Scythe | 10 | 3 / 5 / 2 | PARTIAL |
| `void-avenger-scythe` | Void Avenger Scythe | 11 | 2 / 6 / 3 | PARTIAL |
| `taro-s-prismatic-manslayer` | Taro's Prismatic Manslayer | 10 | 3 / 7 / 0 | PARTIAL |
| `ultimate-lich-king` | Ultimate Lich King (Permanent) | 10 | 3 / 5 / 2 | PARTIAL |
| `burning-blade-of-abezeth` | Burning Blade of Abezeth | 10 | 3 / 5 / 2 | PARTIAL |

## Field evidence and remaining blockers

Every original composite target row (area, ID, route, quest, field) is carried forward in [`BATCH-001-evidence.csv`](BATCH-001-evidence.csv). `NOT_AUDITED` means no new coverage-v1 run; it does not mean unchanged or verified. Wiki evidence below supports the source-record updates, not an assertion that the game's live state was independently checked.

| ID | Verified against exact source | Source-record update | Still unresolved |
|---|---|---|---|
| `nightmare-carnax-s-guardians` | [Item](https://aqwwiki.wikidot.com/nightmare-carnax-s-guardians), [merge](https://aqwwiki.wikidot.com/nightmare-carnax-merge), [Nightmare Queen quests](https://aqwwiki.wikidot.com/nightmare-queen-s-quests) | Identity, Benevolent rarity, non-member, five boosts, six merge ingredients, `/join darkcarnax`, Nightmare Queen; The Last Stand gives Synthetic Viscera ×1 for Nightmare Mote ×18. | Leaf chains, repeatability, live availability; item level not listed. |
| `hollowborn-reaper-s-scythe` | [Item](https://aqwwiki.wikidot.com/hollowborn-reaper-s-scythe), [Shadowrealm merge](https://aqwwiki.wikidot.com/shadowrealm-merge), [Shadow Realm](https://aqwwiki.wikidot.com/shadow-realm), [exact Death's Scythe (2)](https://aqwwiki.wikidot.com/death-s-scythe-2) | Identity, Polearm, level 100, Awesome, +40%, Rank 9, five direct inputs including exact Death's Scythe (2); Kasebel / Lae; Free-player Key to the ShadowLord gate documented. | Nested subrecipes and live availability. |
| `void-avenger-scythe` | [Item](https://aqwwiki.wikidot.com/void-avenger-scythe), [Skew quests](https://aqwwiki.wikidot.com/skew-s-quests), [Skew NPC](https://aqwwiki.wikidot.com/skew-npc) | Identity, Staff, Hidden Secret, +40%, Eternal Rest at Skew, map, Rank 10 Evil, Level 90, Contract with the Abyss and all 11 inputs; one bundled turn-in rewards the weapon and 5 Blood Gems. | Leaf-by-leaf sources and live availability; quest frequency is not stated. |
| `taro-s-prismatic-manslayer` | [Item](https://aqwwiki.wikidot.com/taro-s-prismatic-manslayer), [Taro's quests](https://aqwwiki.wikidot.com/taro-s-quests) | Identity, Sword, Legendary, +30%, freeplayer/non-member item; Member-only “A Test of Temptation,” quest Level 80, Rank 10 Good, original Manslayer and five inputs. | Item Base Level is unlisted; current availability and nested turn-in chains. |
| `ultimate-lich-king` | [Permanent item](https://aqwwiki.wikidot.com/ultimate-lich-king-permanent), [Undead Legion merge](https://aqwwiki.wikidot.com/undead-legion-merge) | Permanent variant distinct from temporary; armor, level 30, Epic, 10,000 Legion Tokens, Underworld at Dage the Evil, image and description. | Live availability; boosts remain `unverified`; token farming sources. |
| `burning-blade-of-abezeth` | [Item](https://aqwwiki.wikidot.com/burning-blade-of-abezeth), [Celestial Champion](https://aqwwiki.wikidot.com/celestial-champion), [Celestial Arena](https://aqwwiki.wikidot.com/celestial-arena), [Aranx's quests](https://aqwwiki.wikidot.com/aranx-s-quests), [Yulgar's dual-wield drop-off](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off), [Nostalgia Quest](https://aqwwiki.wikidot.com/nostalgia-quest), [dual-wield shop](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-shop) | Identity, level 80, non-member, Awesome rarity, 30% all damage, normal image and description recorded. Acquisition is an explicit OR: Celestial Champion after THE FINAL FIGHT! at `/join celestialarena` with 20 Champion Sashes and 3 Gold Voucher 500k, or return the dual version at Yulgar in `/join nostalgiaquest` (Golden 8th Birthday Candle access gate). | Live availability and nested prerequisite/material routes. Nostalgia option applies to owners exchanging the dual item. |

### Composite fields intentionally left partial

For each item, the evidence CSV retains the exact area/ID/route/quest/field key, baseline status and `NOT_AUDITED` after status; it also carries Wiki URLs and source-guide line pointers. Current availability is `unknown` for all six. Taro item membership is `non-member`, but its quest is Member-only; the base item level remains unsourced. Ultimate Lich King's boosts remain `unverified`; no “no boost” inference was made. Merge-only “quest material” questions are structurally different from quest recipes, but no `not_applicable` transition is claimed in the absent after audit. Nested ingredient-source coverage remains open for all applicable recipes.

## Artwork and licensing

Each exact item page linked to the corresponding downloaded PNG; bytes were checked as PNG, opened for visual matching, and SHA-256 recorded in `src/data/aqw-assets.json`. The files were not edited. All six are recorded with `verificationStatus: verified`, `usageStatus: approved`, source URL, dimensions and hash. Credits were added to `public/images/aqw/CREDITS.md`; the repo's existing footer links the [AQ.com asset usage guidelines](https://www.aq.com/lore/guides/assetusageguidelines). This is an attribution/policy record, not a claim of ownership of AE artwork.

| ID | Local path | SHA-256 |
|---|---|---|
| nightmare-carnax-s-guardians | `public/images/aqw/equipment/farm-nightmare-carnax-guardians.png` | `a79cf3e7473cc52c2fc7c021dbbdaa61b4e781c225f6a9171360ae4a5aa3141f` |
| hollowborn-reaper-s-scythe | `public/images/aqw/equipment/farm-hollowborn-reaper-s-scythe.png` | `78e9f6e0237c612def7e36ece316ca3741935b7365cd5fee0118a605a7e890d8` |
| void-avenger-scythe | `public/images/aqw/equipment/farm-void-avenger-scythe.png` | `1dc4ee6a700e4d23e079fc67a8de26f93b5c33d911094217b5dc382b74e9a26b` |
| taro-s-prismatic-manslayer | `public/images/aqw/equipment/farm-taro-prismatic-manslayer.png` | `fd8926c9e38353cef58ab74e61bc846647637d78cbd392c9428ea4793b0b982d` |
| ultimate-lich-king | `public/images/aqw/equipment/farm-ultimate-lich-king-permanent.png` | `9ff59c51cb435cd526482b7a6aa9d10b01cd1fc68e50db897b916f8352fc8c58` |
| burning-blade-of-abezeth | `public/images/aqw/equipment/farm-burning-blade-of-abezeth.png` | `fb6861cbb03234925d7ee135211d8b8d6de3b81f99c90e1bb0eb3c965ebfa30c` |

## Files and integration

- Canonical source: `content-sources/farm/source-recovery/items-20261120.json`.
- Generator: `scripts/build-farm-v2.mjs` now re-resolves approved image records after source-recovery overlays and validates the local SHA-256.
- Generated catalog: `src/content/farm/catalog-v2.generated.json`.
- Asset registry and credits: `src/data/aqw-assets.json`, `public/images/aqw/CREDITS.md`.
- Shared Farm integration: normal V2 item/detail tabs and route tree; no duplicate V4 card band or IDs added. Regression allowance is limited to the sourced Burning Blade exchange route in `tests/farm-public-workflows.test.mjs`.
- `build-farm-v2` completed with 723 total records: 696 physical items and 27 Enhancement profiles, 689 with images, 7 missing images, 674 pending review. These are V2 generator metrics, not the supplied coverage-v1 audit counts.

## QA and audit limitation

- `npm run typecheck`: PASS during this continuation.
- `node scripts/build-farm-v2.mjs`: PASS after a silent 65-second data crawl; generated 723 records, including 696 physical items plus 5 Awe and 22 Blacksmithing Enhancements. It reported 689 images, 7 missing, and 674 pending review across the full catalog (these are V2 metrics, not coverage-v1 counts).
- Focused Nostalgia regression: PASS.
- `node --test --test-name-pattern="all twelve V4 items" tests/farm-v2-interactions.test.mjs`: FAIL due harness filtering out the first test that mounts/renders the directory. Follow-up full `node --test tests/farm-v2-interactions.test.mjs` passed 20/20, including the twelve-item search assertion; this is not an app search regression.
- A broader Farming regression run previously had 85/86 passing; its one assertion was updated narrowly for the source-confirmed Burning Blade exchange path. The subsequent focused twelve-item regression still fails as recorded above.
- `npm run build`: PASS; Vite built production assets and prerendered 1,159 routes plus 404 HTML. The generated catalog contains the six target IDs and corrected canonical route fields. It reports 723 total records including the 27 existing Enhancement profiles; the build reported no duplicate profiles. Vite emitted the large-chunk advisory.
- `npm run browser:smoke:chromium`: FAIL in a separate Enhancement UI case at 390px (`Spiral Carve`, not a BATCH-001 target): the “Lucky pattern” summary resolved but was not visible to Playwright. No BATCH-001 browser-specific pass is claimed.
- An expanded combined test run was interrupted after 83 seconds due a pending event-loop task. Result: 41 passed, 2 failed, 1 cancelled. Failures were outside this batch: an Insignias fixture dereferenced an undefined value, and an image/provenance test expected 700 records but the current catalog has 723 after inclusion of the 27 existing Enhancement profiles. The targeted V2 interaction suite remains a clean PASS.
- No fresh coverage-v1 audit or `compare` delta exists. The earlier `scripts/recovery-audit.mjs` is a Boss V10 audit and is not a valid substitute. Do not treat `src/content/farm/catalog-v2.generated.json` as the requested coverage report, and do not update the PARTIAL checkpoint without a real coverage-v1 after report.

## Next

Locate/establish the authorized coverage-v1 audit generator before relying on coverage transitions. Continue only with the next manifest batch after this batch is reviewed; this run does not execute it.

## Research loop update — 2026-11-21

This update reopens the previously partial fields without resetting already completed image and item facts. Exact Wiki pages were opened and compared with the supplied guide and the canonical source record. Seeds are treated as leads only. Item source facts below do not prove current server availability.

### Reconciled fields

- **Nightmare Carnax's Guardians:** The Last Stand at Nightmare Queen awards Synthetic Viscera ×1 for Nightmare Mote ×18; Wiki does not state recurrence. Dragon Guardians of Carnax costs Synthetic Viscera ×60 and Carnax Essence ×100. Direct six-input recipe and merge NPC/map remain. Other leaf chains and current availability remain unresolved.
- **Hollowborn Reaper's Scythe:** exact direct item is `Death's Scythe (2)` per the merge/Wiki identity, not another Death's Scythe. Free-player map access is through the one-time Key to the ShadowLord quest (Source of Luminance ×50); the map page says Legends can go directly to the boss. Merge NPCs are Kasebel / Lae; Rank 9 remains a separate item gate. Subrecipes and current availability remain unresolved.
- **Void Avenger Scythe:** Eternal Rest is one quest turn-in with all 11 required inputs together, rewarding the scythe and Blood Gem of the Archfiend ×5. Frequency is not stated by Wiki. Per-item farming paths in the supplied guide are leads; remaining Wiki leaf checks are listed below.
- **Taro's Prismatic Manslayer:** exact item page freeplayer tag establishes the item as non-member. `A Test of Temptation` is a Member-only quest; Level 80 and Rank 10 Good are quest gates, not evidence of item Base Level. Item level remains unknown.
- **Ultimate Lich King:** keep the Permanent variant distinct from Temporary. The Underworld route NPC is Dage the Evil; 10,000 Legion Tokens. Boost remains unverified (empty is not interpreted as no boost); current availability and token farming chain remain unresolved.
- **Burning Blade of Abezeth:** retain the Wiki's OR branches: Champion Sash ×20 + Gold Voucher 500k ×3 after THE FINAL FIGHT!, or return the dual item to Yulgar at Nostalgia Quest (Golden 8th Birthday Candle gate). Supplied guide's older 1.5m Gold text conflicts with the current Wiki voucher recipe; canonical route keeps the item-page recipe.

### SOURCES_CHECKED

All item pages listed above were opened on 2026-11-21. Exact supporting pages: [Nightmare item](https://aqwwiki.wikidot.com/nightmare-carnax-s-guardians), [Nightmare merge](https://aqwwiki.wikidot.com/nightmare-carnax-merge), [Nightmare Queen quests](https://aqwwiki.wikidot.com/nightmare-queen-s-quests), [Synthetic Viscera](https://aqwwiki.wikidot.com/synthetic-viscera), [Dragon Guardians](https://aqwwiki.wikidot.com/dragon-guardians-of-carnax), [Carnax Essence](https://aqwwiki.wikidot.com/carnax-essence), [Energized Aura](https://aqwwiki.wikidot.com/energized-aura), [Time Lord's Necronomicon](https://aqwwiki.wikidot.com/time-lord-s-necronomicon), [Unenhanced Aura](https://aqwwiki.wikidot.com/unenhanced-aura), [NSoD shop](https://aqwwiki.wikidot.com/necrotic-sword-of-doom-shop), [Abyssal Contract](https://aqwwiki.wikidot.com/abyssal-contract), [Purified Undead Dragon Essence](https://aqwwiki.wikidot.com/purified-undead-dragon-essence), [Stellaria quests](https://aqwwiki.wikidot.com/stellaria-s-quests), [Perfect Orochi Scales](https://aqwwiki.wikidot.com/perfect-orochi-scales), [Shogun War map](https://aqwwiki.wikidot.com/shogun-war-location); [Hollowborn item](https://aqwwiki.wikidot.com/hollowborn-reaper-s-scythe), [Shadowrealm Merge](https://aqwwiki.wikidot.com/shadowrealm-merge), [Shadow Realm map](https://aqwwiki.wikidot.com/shadow-realm), [Skully quest](https://aqwwiki.wikidot.com/skully-s-quest), [Source of Luminance](https://aqwwiki.wikidot.com/source-of-luminance), [Death's Scythe (2)](https://aqwwiki.wikidot.com/death-s-scythe-2), [Hollowborn Reaper's Minion](https://aqwwiki.wikidot.com/hollowborn-reaper-s-minion); [Skew quests](https://aqwwiki.wikidot.com/skew-s-quests), [Oblivion quests](https://aqwwiki.wikidot.com/oblivion-s-quests); [Taro item](https://aqwwiki.wikidot.com/taro-s-prismatic-manslayer), [Taro quests](https://aqwwiki.wikidot.com/taro-s-quests); [ULK Permanent](https://aqwwiki.wikidot.com/ultimate-lich-king-permanent), [Undead Legion Merge](https://aqwwiki.wikidot.com/undead-legion-merge), [Legion Token](https://aqwwiki.wikidot.com/legion-token); [BBoA](https://aqwwiki.wikidot.com/burning-blade-of-abezeth), [Celestial Champion](https://aqwwiki.wikidot.com/celestial-champion), [Dual BBoA](https://aqwwiki.wikidot.com/dual-burning-blades-of-abezeth), [Yulgar exchange](https://aqwwiki.wikidot.com/yulgar-s-dual-wield-drop-off), [Nostalgia Quest](https://aqwwiki.wikidot.com/nostalgia-quest).

User guide evidence was compared from `sources/FARMING_ITEM_GUIDE.txt`: Nightmare boost at lines 54–55; Void Avenger inputs and map/boss labels at 4574–4598; Taro Member/Level/Rank/original-item gates and material quantities at 4819–4843; ULK 10k token route at 5283–5284; Hollowborn nested materials and ambiguous abbreviated Death's Scythe at 7651–7683. The guide's old BBoA 1.5m Gold statement is at lines 819–823 and conflicts with the exact Wiki item's three Gold Voucher 500k requirement. The prior research addendum is `research/BATCH_001_PARTIAL_RETRY_AND_SOURCE_FACTS.json`; its `wiki_documented` facts are leads until checked against the pages above.

### UNRESOLVED_FIELD_MATRIX

| ID | Field / key | State after this research | Next action |
|---|---|---|---|
| Nightmare Carnax's Guardians | `farming/nightmare-carnax-s-guardians / route=guide-coverage-source / quest=The Last Stand / quest-materials` | Synthetic Viscera ×1 reward for Nightmare Mote ×18 verified; repeatability not stated. Remaining nested leaves are incomplete. | Verify each remaining item-to-leaf quest/drop and map, especially Purified Undead Dragon Essence unlock; do not infer current availability. |
| Hollowborn Reaper's Scythe | `farming/hollowborn-reaper-s-scythe / route=guide-coverage-source / materials` | Exact `Death's Scythe (2)` identity, key quest access and direct recipe verified. Other recipe subtrees still incomplete. | Verify each subrecipe ingredient and source/map; establish current availability independently. |
| Void Avenger Scythe | `farming/void-avenger-scythe / route=guide-coverage-source / quest=Eternal Rest / quest-materials` | All 11 direct inputs and one bundled turn-in verified. Current record's explicit Level 90 / Rank 10 Evil / Contract gate retained. | Trace each exact leaf on Wiki, including quest access prerequisites and map; repetition frequency remains unstated. |
| Taro's Prismatic Manslayer | `farming/taro-s-prismatic-manslayer / route=guide-coverage-source / quest=A Test of Temptation / membership, level` | Item non-member; quest member-only; quest Level 80 distinct from unlisted item Base Level. | Trace all five reagent routes; verify present live availability; do not fill item level. |
| Ultimate Lich King (Permanent) | `farming/ultimate-lich-king / route=guide-coverage-source / boosts, availability, materials` | Exact Permanent identity, Level 30, Epic, 10,000 Legion Tokens, Dage the Evil at Underworld verified; boost remains unverified. | Verify any boost from an independent authoritative source; trace a token route and determine live availability. |
| Burning Blade of Abezeth | `farming/burning-blade-of-abezeth / route=guide-coverage-source / OR materials, availability` | Both branches and exact voucher recipe verified; guide conflicts on the Celestial Champion currency presentation. | Verify prerequisite/material leaf routes and current shop availability; preserve OR semantics. |

### Current run status

- Canonical source updated only for source-backed route clarifications and Taro's distinct item/quest membership and level semantics. All six image files were already exact-page-linked, visually checked and SHA-256 recorded; no asset was redownloaded or changed in this continuation.
- Two prior record defects were corrected: Taro's item membership was separated from its Member-only quest (and Level 80 from item Base Level), and Void Avenger's 11 inputs were clarified as one bundled quest turn-in. Additional route details were added for Hollowborn access/NPC, Nightmare's Synthetic Viscera source, and the ULK merge NPC. BBoA's existing OR recipe was independently reconciled and retained.
- Fresh coverage-v1 output is still unavailable, so the six target outcomes remain PARTIAL and no `batchctl compare`/checkpoint update was fabricated.
- QA rerun results for this continuation are recorded in the handoff section below.
