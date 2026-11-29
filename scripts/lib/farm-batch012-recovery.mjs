import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { loadVerifiedFarmPages } from './farm-review-parser.mjs';
import { materialId } from '../../src/lib/material-requirements.mjs';

const prefix = 'https://aqwwiki.wikidot.com/';
const reference = url => url.startsWith('https://www.aq.com/')
  ? { url, label: 'Artix Design Notes', sourceType: 'official' }
  : { url, label: 'AQW Wiki', sourceType: 'wiki' };
const recipeKey = rows => rows.map(row => `${materialId(row.name)}:${row.quantity}`).sort().join('|');

function addSources(route, ...urls) {
  route.sources = [...new Map([...route.sources, ...urls.map(reference)].map(row => [row.url, row])).values()];
}

function loadPages(proofs) {
  return loadVerifiedFarmPages(proofs.map(proof => ({
    url: proof.url, sourceFile: proof.path, sourceHash: proof.sha256,
  })));
}

function checkedBody(proof, name) {
  const bytes = readFileSync(proof.path);
  if (createHash('sha256').update(bytes).digest('hex') !== proof.sha256)
    throw new Error('Changed Batch 012 source: ' + proof.path);
  const html = bytes.toString('utf8');
  const body = html.split('id="page-content"')[1]?.split('id="page-info-break"')[0];
  if (!body || !html.includes(`<title>${name.replaceAll('&', '&amp;')} - AQW</title>`))
    throw new Error('Wrong Batch 012 Wiki identity: ' + name);
  const tags = html.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
  return { html: body, text: body.replace(/<[^>]*>/g, '').replace(/\s+/g, ' '), tags };
}

function applyStats(item, record, { html, text, tags }) {
  const { url, sha256: sourceHash } = record.item;
  const free = tags.includes('>freeplayer</a>');
  const legend = tags.includes('>legend</a>');
  if (free !== legend) {
    item.membership = free ? 'non-member' : 'member';
    item.fieldEvidence = { ...item.fieldEvidence, membership: url };
  }
  if (record.availabilitySource) {
    item.availability = 'available';
    item.fieldEvidence = { ...item.fieldEvidence, availability: record.availabilitySource };
  }
  if (record.seasonalShop) {
    if (!tags.includes('>seasonal</a>') || !html.includes('alt="seasonallarge.png"'))
      throw new Error('Batch 012 seasonal class proof mismatch: ' + item.id);
    item.rarity = 'Seasonal Rarity';
    item.availability = 'seasonal';
    item.fieldEvidence = { ...item.fieldEvidence, rarity: url, availability: record.seasonalShop };
  }
  const boosts = [];
  if (record.damage) {
    const { percent, targets } = record.damage;
    const matches = text.matchAll(new RegExp(`${percent}% more damage to ([a-z, ]+?) monsters`, 'gi'));
    const expected = targets.map(target => target.toLowerCase()).join(',');
    const exact = [...matches].some(([, names]) =>
      names.toLowerCase().replace(/\band\b/g, '').split(/[, ]+/).filter(Boolean).join(',') === expected);
    if (!exact)
      throw new Error('Unproven Batch 012 damage target: ' + record.id);
    boosts.push(targets[0] === 'All' ? { kind: 'damageToAll', percent }
      : { kind: 'damageToTagged', targets, percent });
  }
  if (record.indexedDamage) {
    const proof = record.indexedDamage;
    if (proof.itemPath !== new URL(url).pathname || proof.tab !== 'All Monsters' ||
        !text.includes(`damage boost ${proof.percent}%`))
      throw new Error('Batch 012 indexed boost does not match the item: ' + record.id);
    boosts.push({ kind: 'damageToAll', percent: proof.percent, targetSource: proof.url });
  }
  for (const bonus of record.bonuses || []) {
    const terms = { gold: 'gold', experience: '(?:exp|xp)', reputation: 'rep', classPoints: 'class points' };
    if (!new RegExp(`${bonus.percent}% (?:boost to |more |)?[^.()]*\\b${terms[bonus.kind]}\\b`, 'i').test(text))
      throw new Error('Unproven Batch 012 bonus: ' + record.id + '/' + bonus.kind);
    boosts.push(bonus);
  }
  if (boosts.length) {
    item.boosts = boosts.map(boost => ({ ...boost, scope: 'equipped', source: url, sourceHash }));
    item.boostReviewStatus = 'verified';
    item.fieldEvidence = { ...item.fieldEvidence, boosts: url };
  } else if (item.boostReviewStatus === 'none') {
    item.boostReviewStatus = 'unverified';
  }
  const baseLevel = text.match(/Base Level: (\d+)/);
  if (baseLevel) {
    item.level = Number(baseLevel[1]);
    item.fieldEvidence = { ...item.fieldEvidence, level: url };
  }
}

function questPanel(quest, pages) {
  const page = pages.get(quest?.source);
  const panel = page?.quests.find(candidate => candidate.name === quest.quest && candidate.sectionIdentity === quest.sectionIdentity);
  if (!panel || page.sourceHash !== quest.sourceHash || recipeKey(panel.required) !== recipeKey(quest.rows))
    throw new Error('Batch 012 quest recipe mismatch: ' + quest?.id);
  return panel;
}

function locateMerge(route, page, shop, map, location, npc) {
  if (!page?.text.includes(`Map Name: ${map}`) || !page.itemLinks.some(link => link.url === shop))
    throw new Error('Batch 012 merge map proof mismatch: ' + map);
  route.location = location;
  route.mapCommand = `/join ${map}`;
  route.npc = npc;
  route.completionTasks = route.completionTasks.map(task => ({ ...task,
    location: route.location, map: route.mapCommand, npc,
  }));
}

function applyVindicatorGuide(item, route, pages, shop) {
  const hub = pages.get(prefix + 'ultra-gramiel-hub');
  const source = pages.get(prefix + 'mysterious-figure-s-quests');
  const names = ['Trial of the Vessel', 'Echoes of a Forgotten Fate'];
  const ready = source?.quests.filter(quest => names.some(name => quest.name === `${name} (Weekly Quest)`));
  const cost = route.directMaterials.find(row => row.itemId === 'condensed-grace')?.quantity;
  if (cost !== 4 || ready?.length !== 2 || ready.some((quest, index) =>
    quest.name !== `${names[index]} (Weekly Quest)` || quest.repeatability !== 'weekly' ||
    !quest.requirements.includes('Must be Level 80.') || !quest.requirements.includes('Rank 10 Hollowborn.') ||
    !quest.text.includes(`already completed the "${names[1 - index]}" quest this week`) ||
    !quest.fixedRewards.some(row => row.name === 'Condensed Grace' && row.quantity === 1)))
    throw new Error('Batch 012 Condensed Grace weekly proof mismatch');
  locateMerge(route, hub, shop, 'ultragramielhub', 'Ultra Gramiel Hub', 'Mysterious Figure (NPC)');
  item.level = 80;
  item.fieldEvidence = { ...item.fieldEvidence, level: source.url };
  addSources(route, hub.url, source.url);
  route.description = "Nhận 4 Condensed Grace rồi đổi tại Gramiel's Merge ở /join ultragramielhub.";
  const weeklyChoice = 'Chọn Trial of the Vessel hoặc Echoes of a Forgotten Fate mỗi tuần. Mỗi lượt cho 1 Condensed Grace. Có thể đổi nhánh vào tuần sau.';
  const questAccess = 'Cần cấp 80, Rank 10 Hollowborn và hoàn thành Isa, Reversed - Realized để nhận quest Condensed Grace.';
  route.completionTasks = route.completionTasks.map(task => ({ ...task, preconditions: [questAccess, weeklyChoice] }));
  route.farmTime = { kind: 'gated', period: 'weekly', requiredRuns: cost, yieldPerRun: 1,
    minimumResets: cost - 1, rangeHours: null, scope: 'Condensed Grace', source: source.url,
    sourceHash: source.sourceHash, assumptions: ['Có thể làm lượt đầu ngay nếu đủ điều kiện.',
      'Hai quest cấp Condensed Grace dùng chung giới hạn một lượt mỗi tuần.'] };
  route.guidePaths = [{ id: 'condensed-grace', label: 'Condensed Grace', coverage: 'acquisition_only',
    verificationStatus: 'verified', steps: [{ id: 'weekly-choice', title: 'Chọn một quest mỗi tuần',
      text: `${questAccess} Gặp Mysterious Figure. ${weeklyChoice}`, sources: [source.url, hub.url] },
    ...ready.map((quest, index) => ({ id: materialId(names[index]), title: names[index],
      text: quest.required.map(row => `${row.name} ×${row.quantity}`).join(', '), sources: [source.url] })),
    { id: 'merge', title: "Gramiel's Merge", text: route.description, sources: [shop, hub.url] }] }];
}

function applyFireAvatarGuide(route, pages, shop) {
  const fire = pages.get(prefix + 'fire-avatar');
  const ultra = pages.get(prefix + 'ultra-avatar-tyndarius-location');
  if (!ultra?.joinCommands.includes('/join ultratyndarius') ||
      !ultra.itemLinks.some(link => link.url === shop) ||
      !ultra.text.includes('Only accessible to players level 61 and above.') ||
      !ultra.text.includes("Must have completed the 'Avatar of Fire' quest to access this location."))
    throw new Error('Batch 012 Ultra Tyndarius unlock proof mismatch');
  locateMerge(route, fire, shop, 'fireavatar', 'Fire Avatar', 'Galanoth (NPC)');
  addSources(route, fire.url, ultra.url);
  route.description = 'Đổi tại FireAvatar Merge ở /join fireavatar hoặc /join ultratyndarius.';
  route.farmTasks = route.farmTasks.map(task => ({ ...task, map: route.mapCommand, npc: route.npc }));
  route.guidePaths = [{ id: 'fireavatar-merge', label: 'FireAvatar Merge', coverage: 'acquisition_only',
    verificationStatus: 'verified', steps: [{ id: 'ultra-access', title: 'Mở Ultra Avatar Tyndarius',
      text: 'Đạt cấp 61 và hoàn thành Avatar of Fire để vào /join ultratyndarius lấy Avatar Tyndarius Insignia.', sources: [ultra.url] },
    { id: 'merge', title: 'Đổi vật phẩm', text: route.description, sources: [shop, fire.url, ultra.url] }] }];
}

function addBladeExchange(item, page) {
  const shop = prefix + 'yulgar-s-dual-wield-drop-off';
  const map = prefix + 'nostalgia-quest';
  const tree = page.mergeRecipes.find(recipe => recipe.status === 'explicit-list')?.tree;
  if (tree?.kind !== 'allOf' || recipeKey(tree.requirements) !== 'dual-hollowborn-oblivion-blade:1' ||
      ![shop, map].every(url => page.locationLinks.some(link => link.url === url)))
    throw new Error('Batch 012 Hollowborn reverse merge proof mismatch');
  const id = 'yulgar-dual-wield-drop-off';
  const location = "Yulgar's Dual Wield Drop Off - Nostalgia Quest";
  const mapCommand = '/join nostalgiaquest';
  const description = 'Mang Dual Hollowborn Oblivion Blade ×1 và Golden 8th Birthday Candle trong hành trang. Gặp Yulgar để đổi bản Dual về bản đơn.';
  const route = { id, method: 'Merge', regionId: null, location, mapCommand, npc: 'Yulgar', description,
    sources: [reference(page.url), reference(shop), reference(map)], steps: [description],
    prerequisites: [{ value: 'Golden 8th Birthday Candle', source: map }],
    directMaterials: tree.requirements, materialTree: tree, materialTotalsComplete: false,
    ingredientApplicability: { questIngredients: 'not_applicable', source: page.url,
      reason: 'The shop exchanges an existing dual blade directly.' },
    completionTasks: [{ id: 'receive-hollowborn-oblivion-blade-' + id, quest: null,
      title: 'Merge Hollowborn Oblivion Blade', source: page.url, location, map: mapCommand, npc: 'Yulgar',
      preconditions: ['Golden 8th Birthday Candle'], requirements: [], rows: tree.requirements, reward: item.name }] };
  // The existing dual blade is an exchange input. Expanding its recipe would recurse into the single blade.
  item.acquisitionRoutes = [...item.acquisitionRoutes.filter(existing => existing.id !== id), route];
}

function applyReviewedMergeGuide(route, item, guide) {
  const { location, map, npc, preconditions, steps } = guide;
  if (guide.minimumLevel) {
    item.level = guide.minimumLevel;
    item.fieldEvidence = { ...item.fieldEvidence, level: guide.levelSource };
  }
  route.location = location;
  route.mapCommand = map;
  route.npc = npc;
  route.completionTasks = route.completionTasks.map(task => ({
    ...task, location, map, npc,
    preconditions: [...new Set([...(task.preconditions ?? []), ...preconditions])],
  }));
  addSources(route, ...steps.flatMap(step => step.sources));
  route.guidePaths = [{
    id: 'batch-012-merge', label: 'Cách nhận qua Merge', coverage: 'acquisition_only',
    verificationStatus: 'verified', availability: item.availability, steps,
  }];
}

export function applyBatch012FarmRecovery(items, registry, recovery) {
  if (recovery.records.length !== 20 || new Set(recovery.records.map(record => record.id)).size !== 20)
    throw new Error('Batch 012 requires twenty unique identities');
  const pages = new Map(loadPages([...recovery.sources, ...recovery.records
    .filter(record => record.mergeShop || record.quests).map(record => record.item)]).map(page => [page.url, page]));

  for (const record of recovery.records) {
    const item = items.find(candidate => candidate.id === record.id);
    const route = item?.acquisitionRoutes.find(candidate => candidate.id === record.routeId);
    const url = record.item.url;
    if (!route || item.wikiUrl !== url) throw new Error('Batch 012 identity mismatch: ' + record.id);
    applyStats(item, record, checkedBody(record.item, item.name));

    if (record.mergeShop) {
      const page = pages.get(url);
      const source = prefix + record.mergeShop;
      if (route.method !== 'Merge' || !page.itemLinks.some(link => link.url === source) ||
          !route.directMaterials?.length || !page.mergeRecipes.some(({ tree }) =>
            tree?.kind === 'allOf' && recipeKey(tree.requirements) === recipeKey(route.directMaterials)))
        throw new Error('Batch 012 merge proof mismatch: ' + record.id);
      route.ingredientApplicability = { questIngredients: 'not_applicable', source: url,
        reason: 'The direct acquisition is a shop merge. Its listed ingredients stay on the merge route.' };
      addSources(route, source);
      if (record.mergeShop === 'gramiel-s-merge') applyVindicatorGuide(item, route, pages, source);
      if (record.mergeShop === 'fireavatar-merge') applyFireAvatarGuide(route, pages, source);
      if (record.mergeGuide) applyReviewedMergeGuide(route, item, record.mergeGuide);
      if (record.addDirectGuide) {
        route.guidePaths = [{ id: 'batch-012-merge', label: 'Cách nhận qua Merge', coverage: 'acquisition_only',
          verificationStatus: 'verified', steps: [{ id: 'merge', title: route.location,
            text: `Đổi ${item.name} bằng công thức của shop tại ${route.mapCommand}.`, sources: [url, source] }] }];
      }
    }

    if (record.shop) {
      const source = prefix + record.shop;
      const shop = pages.get(source);
      const entry = shop?.shopRows.find(row => row.url === url);
      const gate = registry.quests[record.gate];
      questPanel(gate, pages);
      const hasGate = entry?.requirements.some(requirement => requirement.includes(gate.quest)) ||
        shop?.text.includes(`'${gate.quest}' quest to access this shop`);
      if (route.method !== 'Shop' || !entry || entry.purchase.amount !== 0 ||
          entry.purchase.currency !== 'ACs' || !hasGate ||
          !route.questWorkflowIds.includes(record.gate))
        throw new Error('Batch 012 shop gate mismatch: ' + record.id);
      route.purchase = entry.purchase;
      route.ingredientApplicability = { directMaterials: 'not_applicable', source,
        reason: `Purchase costs 0 AC. ${gate.quest} is an unlock requirement with its own recipe.` };
      addSources(route, source);
      route.completionTasks = route.completionTasks.map(task => task.reward === item.name
        ? { ...task, purchase: entry.purchase, preconditions: [`Must complete ${gate.quest}.`] } : task);
    }

    if (record.quests) {
      const costs = record.quests.map(id => {
        const quest = registry.quests[id];
        const panel = questPanel(quest, pages);
        if (!panel[record.rewardKind].some(reward => reward.wikiUrl === url) || !route.questWorkflowIds.includes(id))
          throw new Error('Batch 012 reward proof mismatch: ' + id);
        const rows = structuredClone(quest.rows);
        return { id, name: quest.quest, rows, tree: { kind: 'allOf', requirements: rows.map(row => ({
          ...row, kind: 'item', itemId: row.itemId || materialId(row.name),
        })) } };
      });
      if (costs.length === 1) {
        route.directMaterials = costs[0].rows;
        route.materialTree = costs[0].tree;
        if (record.npc) {
          const questPage = pages.get(registry.quests[costs[0].id].source);
          if (!questPage.text.includes('Quests Begun From: ' + record.npc) ||
              !pages.get(url).locationLinks.some(link => link.url === prefix + record.map.split(' ').at(-1)))
            throw new Error('Batch 012 quest geography mismatch: ' + record.id);
          route.npc = record.npc;
          route.mapCommand = record.map;
        }
      } else {
        // The selected workflow reads a single option. A tree of all costs
        // provides the alternatives for consumers that do not select a quest.
        route.materialTree = { kind: 'anyOf', requirements: costs.map(cost => cost.tree) };
        route.questOptions = costs.map(cost => ({ name: cost.name, questId: cost.id,
          workflowIds: [cost.id], directMaterials: cost.rows }));
      }
      route.materialTotalsComplete = false;
    }
    if (record.reverseExchange) addBladeExchange(item, pages.get(url));
  }
}
