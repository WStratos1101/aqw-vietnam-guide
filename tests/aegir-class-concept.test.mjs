import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {comboFlow, displayClassCategory} from '../src/lib/class-presentation.mjs';
import {targetEffects} from '../src/lib/class-ui-v12-8.mjs';

const read = path => JSON.parse(fs.readFileSync(path, 'utf8'));
const profile = read('src/content/classes/aegir-concept.json');
const body = read('public' + profile.bodyUrl);
const { rotations } = read('research/aegir-balance/nuke-rotation.json');
const spec = read('research/aegir-balance/spec.json');
const config = read('research/aegir-balance/balance-config.json');
const humanity = read('src/content/classes/aegir-humanity.json');

test('standalone Endgame concept has all slots, passives and no acquisition steps', () => {
  assert.equal(displayClassCategory(profile, []), 'Endgame');
  assert.equal(body.classId, profile.id);
  assert.equal(profile.slug, 'aegirs-unnamed-hunter');
  assert.deepEqual(profile.aliases, []);
  assert.equal(profile.name, 'Aegir Nameless Hunter');
  assert.equal(profile.abbreviation, 'ANH');
  assert.doesNotMatch(JSON.stringify(body), /Recorded Damage|ghi nhận|sát thương đã gây|Chronomancer/i);
  for (const skill of body.skills.filter(s => s.skillNumber && s.skillNumber < 5)) {
    assert.deepEqual(skill.effects.find(effect => /^Corrupted Hunter tăng/.test(effect.text)).targets, ['SELF']);
  }
  assert.equal(profile.concept.levelRequirement, 100);
  assert.deepEqual(body.obtainSteps, []);
  assert.equal(body.acquisition, undefined);
  assert.equal(read('src/content/classes/catalog.json').some(c => c.id === profile.id || c.slug === profile.slug), false);
  assert.deepEqual(body.skills.filter(s => s.passive).map(s => s.name), spec.passives.map(s => s.name));
  assert.equal(body.skills.find(s => s.rankRequirement === 10).name, 'Hunter Song');
  assert.ok(profile.shortDescription.split(/\s+/).length >= 80);
  assert.ok(profile.concept.lore.join(' ').split(/\s+/).length >= 300);
  assert.doesNotMatch(profile.concept.lore.join(' '), /Arknights|Rhodes Island|Skadi|Seaborn/i);
  for (const skill of body.skills) assert.ok(skill.effects.every(e => !e.name || !e.text.startsWith(e.name + ":")));
  assert.doesNotMatch(JSON.stringify(body.skills), /Guaranteed Hit|Đòn đánh luôn trúng|Hệ số nuke|0,20 \+/);
  for (const expected of spec.skills) {
    const skill = body.skills.find(s => s.skillNumber === expected.slot);
    assert.equal(skill.cooldownSeconds, expected.cooldownSeconds);
    assert.equal(skill.humanityCost, humanity.resource.skillCosts[expected.slot]);
    assert.equal(skill.manaCost, undefined);
    assert.match(skill.conceptImage, new RegExp("/0" + expected.slot + "_"));
    assert.ok(fs.existsSync("public" + skill.conceptImage));
    assert.equal(skill.rangeDisplay ?? skill.rangeCategory, expected.range);
  }
  const effects = targetEffects(body.skills.find(s => s.skillNumber === 3));
  const sharedBurden = effects.find(e => e.name === 'Shared Burden');
  assert.deepEqual(sharedBurden.targets, ['ALLY']);
  assert.equal(sharedBurden.text, 'Giảm 20% All Out và 30% Healing Intake, tăng 20% All In trong 4 giây. Không cộng dồn. Mỗi lần sử dụng làm mới thời hạn kể cả khi đánh hụt.');
  assert.ok(effects.some(e => e.name === 'Oath of Drowning' && e.targets.includes('ENEMY')));
});

test('Class Codex exposes separate Nuke and DPS combos with simulated button priorities', () => {
  assert.deepEqual(body.combos.map(combo => combo.title), ['Nuke', 'DPS']);
  for (const [index, rotation] of Object.values(rotations).entries()) {
    const flows = comboFlow(body.combos[index]);
    const opening = rotation.casts.filter(row => row.skill !== 1).slice(0, 3).map(row => row.skill);
    assert.deepEqual(flows.find(flow => flow.id === 'opening').sequences, [opening]);
    assert.deepEqual(flows.find(flow => flow.id === 'loop').sequences, [rotation.policy.priority]);
    assert.deepEqual(flows.find(flow => flow.id === 'finisher').sequences, [[5]]);
    assert.ok(flows.every(flow => flow.showInstruction && !flow.sequences.flat().includes(1)));
    assert.equal(flows.find(flow => flow.kind === 'setup').itemId, humanity.items.items[0].id);
  }
  assert.doesNotMatch(JSON.stringify(body.combos), /Recorded Damage|Average DPS|Fan-made simulation|B · Dồn sát thương/);
});

test('DPS rotation respects cooldowns, uses caster stacks and sustains Humanity', () => {
  const rotation = rotations.dps;
  const sustained = rotation.windows['120'];
  assert.ok(sustained.auto_attacks > 0 && sustained.finishers.length > 1);
  assert.equal(sustained.depleted_casts, 0);
  assert.ok(sustained.finishers.every(row => row.pre === 20));
  assert.ok(sustained.finishers.every(row => row.humanity_after === 25));
  const last = {};
  for (const [i, row] of rotation.casts.entries()) {
    assert.ok(row.post <= 20);
    assert.equal(row.phase, row.pre <= 6 ? 'Physical' : row.pre <= 13 ? 'Magical' : 'True');
    if (i) assert.ok(row.cast - rotation.casts[i - 1].cast >= config.model.lock - 1e-6);
    const previous = last[row.skill];
    if (previous) {
      const cooldown = Math.max(config.model.cooldown_floor, spec.cooldownsBaseSeconds[row.skill] * (1 - previous.haste));
      assert.ok(row.cast - previous.cast >= cooldown - 1e-6);
    }
    last[row.skill] = row;
    if (row.skill === 5) {
      const coefficient = 80 * (row.pre / 20) ** 2 * (row.insight === 6 ? 1.15 : 1);
      assert.ok(Math.abs(row.damage - 6000 * coefficient) < 1e-6);
      assert.equal(row.post, 0);
      assert.equal(row.prey_after, 0);
      assert.equal(row.erosion_after, 0);
    }
  }
});

test("ANH resource and item registry match the Class Codex export", () => {
  const { resource, items: { items: [wish] } } = humanity;
  assert.equal(resource.initial, 25);
  assert.equal(resource.maximum, 25);
  assert.equal(resource.minimum, 0);
  assert.equal(resource.automaticCombatRecovery, false);
  assert.equal(resource.naturalRecovery, "Rest");
  assert.ok(body.skills.filter(s => s.passive).every(s => s.humanityCost === 0));
  const effects = body.skills.find(s => s.skillNumber === 5).effects.filter(e => /\nHồi .*Humanity/.test(e.text));
  assert.deepEqual(effects, [
    { text: "Tiêu thụ toàn bộ Corrupted Hunter.\nHồi 10 Humanity nếu bản thân có dưới 20 stack Corrupted Hunter.", targets: ["SELF"] },
    { text: "Tiêu thụ toàn bộ Corrupted Hunter.\nHồi đầy Humanity nếu bản thân có đủ 20 stack Corrupted Hunter.", targets: ["SELF"] },
  ]);
  assert.equal(wish.id, "wish-of-hunter");
  assert.equal(wish.name, "Homeland Elegy");
  assert.equal(profile.acquisitionSummary, "Merge tại: Hunter Song's Merge");
  assert.equal(wish.classId, body.classId);
  assert.equal(wish.humanityBelow, 5);
  assert.equal(wish.humanityCost, 0);
  assert.equal(wish.humanityRecovery, 10);
  assert.equal(wish.corruptedHunterLoss, 5);
  assert.equal(wish.cooldownSeconds, 30);
  assert.equal(wish.image, "/images/aqw/class-items/tidal-elegy.png");
  assert.deepEqual([...fs.readFileSync("public" + wish.image).subarray(0, 8)], [137,80,78,71,13,10,26,10]);
  const boss = read('src/content/ultra/isharmla-encounter.json').boss;
  assert.deepEqual(boss.accessRequirements, ["Hoàn thành Migration of Sea Saga. Level 80 trở lên."]);
});

test("ANH uses six local PNGs and isolates passive stats into SELF rows", () => {
  assert.equal(new Set(body.skills.map(s => s.conceptImage)).size, 6);
  const passives = body.skills.filter(s => s.passive);
  assert.equal(new Set(passives.map(s => s.conceptImage)).size, 1);
  assert.match(passives[0].conceptImage, /06_passive_shared\.png$/);
  assert.deepEqual(passives.map(s => s.effects.length), [2, 5, 6]);
  assert.ok(passives.every(s => s.effects.every(e => e.targets.join() === "SELF")));
  assert.equal(passives[1].effects[0].text, "Tăng 20% END.");
  assert.deepEqual(passives[2].effects.map(effect => effect.text), [
    "Tăng 30% Crit Damage.",
    "2 stack Corrupted Hunter: Giảm 2% All In.",
    "4 stack Corrupted Hunter: Tăng 4% Haste.",
    "8 stack Corrupted Hunter: Tăng 8% Crit Chance.",
    "16 stack Corrupted Hunter: Tăng 16% Dodge.",
    "20 stack Corrupted Hunter: Tăng 20% All Out.",
  ]);
  const skill2 = body.skills.find(s => s.skillNumber === 2);
  assert.equal(skill2.effects.find(e => e.name === "Predator's Insight").text,
    "Predator's Insight tăng 1 stack khi đánh trúng. Mỗi stack tăng 3% Crit Chance và 2% Crit Damage trong 8 giây, tối đa 6 stack. Mỗi lần áp làm mới thời hạn.");
  assert.equal(skill2.effects.find(e => e.name === "Prey's Smell").text,
    "Prey's Smell tăng 1 stack khi đánh trúng. Mỗi stack giảm 3% Damage Resistance và 2% Hit Chance trong 8 giây, tối đa 6 stack. Mỗi lần áp làm mới thời hạn.");
  assert.equal(body.skills[0].damageDisplay, undefined);
  assert.equal(spec.skills[0].powerPercent, 130);
  assert.match(body.skills.find(s => s.skillNumber === 4).effects.find(e => e.name === 'Erosion').text, /3% All Out/);
});
