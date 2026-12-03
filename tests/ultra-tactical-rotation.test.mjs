import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import { build } from "esbuild";

const compiled = await build({
  entryPoints: ["src/features/ultra/tactical-rotation.ts"],
  platform: "node",
  format: "esm",
  bundle: true,
  write: false,
});
const { inlineSkillRuns, presentLoadout, presentPhaseRotation } = await import(
  "data:text/javascript;base64," + Buffer.from(compiled.outputFiles[0].text).toString("base64")
);
const read = (name) => JSON.parse(fs.readFileSync("src/content/ultra/" + name + ".json"));
const source = read("team-loadouts").encounters;
const recovery = read("recovery").teamLoadouts;

test("QCM uses the sourced spam group and cooldown action without flattening it into a rotation", () => {
  const choice = recovery["gramiel-the-graceful"]["recovery-team-1"][0].primaryClass;
  const result = presentLoadout(choice);
  assert.deepEqual(result.prebuff, []);
  assert.deepEqual(result.combos[0].steps, [2, 3, 4, 5]);
  const { steps, mode, cooldown } = result.combos[1];
  assert.deepEqual(steps, [2, 3]);
  assert.equal(mode, "spam");
  assert.equal(cooldown.skill, 5);
  assert.deepEqual(cooldown.then, [4, 5]);
  assert.match(cooldown.source, /spam 2 - 3.*5 CD xong/);
  assert.ok(!result.notes.some((note) => note.text === cooldown.source));
});

test("Drago's Focus cycle keeps both approximate cooldown fractions and the original action order", () => {
  const choice = source["ultra-drago"]["source-team-1"][0].primaryClass;
  const result = presentLoadout(choice);
  const cycle = result.notes.find((note) => note.tauntCycle);
  assert.equal(cycle.taunt, true);
  assert.deepEqual(cycle.tauntCycle, { skill: 3, skillCooldown: "1/2", scrollCooldown: "2/3" });
  assert.ok(result.notes.some((note) => note.taunt && /Bowmaster Algie/.test(note.text)));
});

test("Grouped repeats, optional skills and the Kolr phase restriction stay distinct", () => {
  const king = recovery["kolr-usurper-of-flames"]["recovery-team-1"][0].primaryClass;
  const kingResult = presentLoadout(king);
  assert.deepEqual(kingResult.combos[0].steps, [4, { kind: "repeat", skills: [3, 2], times: 2 }, 4, 3, 2, 5]);
  assert.deepEqual(kingResult.combos[1].steps, [{ kind: "repeat", skills: [3, 2], times: 4 }, 5]);
  assert.match(kingResult.combos[1].label, /không dùng skill 4/);
  const vhl = recovery["god-of-the-depths"]["recovery-team-1"][0].primaryClass;
  assert.equal(presentLoadout(vhl).combos[0].steps.filter((step) =>
    typeof step === "object" && step.kind === "optional" && step.skill === 3).length, 2);
});

test("Darkon opens with a sourced prebuff, leaves priority unordered and separates Taunt from healing", () => {
  const phases = read("darkon-phases").phases;
  const entry = phases[0].recommendedRotations.find((rotation) => rotation.className === "LightCaster");
  const opening = presentPhaseRotation(entry.sequence, entry.notes, true, "lightcaster");
  assert.deepEqual(opening.prebuff, [4]);
  assert.deepEqual(opening.combos[0].steps, [2, 3, 5]);
  assert.equal(opening.combos[0].mode, "priority");
  assert.ok(opening.notes.some((note) => !note.taunt && note.skill === 4));
  assert.deepEqual(presentPhaseRotation(entry.sequence, entry.notes, false, "lightcaster").prebuff, []);
});

test("Inline actions preserve their conditions and keep cooldown fractions as text", () => {
  const parts = inlineSkillRuns("Khi 4 CD xong thì dùng 4 - 5. Canh CD gần 1/2.");
  assert.deepEqual(parts, [
    { text: "Khi 4 CD xong thì dùng " },
    { steps: [4, 5] },
    { text: ". Canh CD gần 1/2." },
  ]);
});
