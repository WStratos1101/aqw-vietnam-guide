import { readFileSync } from 'node:fs';
import { materialId, validateMaterials } from '../../src/lib/material-requirements.mjs';
import { sumMaterials } from '../../src/lib/farm-workflows.mjs';
import { loadVerifiedFarmPages, readFarmMergeOffers } from './farm-review-parser.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const signature = rows => JSON.stringify(rows.map(row => [row.name, row.quantity]).sort());
const allOf = rows => ({ kind: 'allOf', requirements: rows.map(row => ({ ...row, kind: 'item' })) });

function cite(route, source) {
  if (!route.sources.some(entry => entry.url === source)) {
    route.sources.push({ url: source, label: 'AQW Wiki', sourceType: 'wiki' });
  }
}

function setGuide(route, source, description, steps = [description]) {
  cite(route, source);
  route.description = description;
  route.guidePaths = [{
    id: 'verified-acquisition', label: 'Cách nhận', coverage: 'acquisition_only',
    verificationStatus: 'verified', availability: 'unknown',
    steps: steps.map((text, index) => ({
      id: 'acquisition-' + (index + 1), title: 'Bước ' + (index + 1), text, sources: [source],
    })),
  }];
}

function recoverMerge(item, page, merge, shop, items) {
  const route = item.acquisitionRoutes.find(route => route.id === 'wiki-location');
  const recipe = page.mergeRecipes[0]?.tree.requirements;
  const offer = shop && readFarmMergeOffers(readFileSync(shop.sourceFile, 'utf8'), shop.url,
    new Set([item.wikiUrl])).get(item.wikiUrl);
  if (route?.method !== 'Merge' || route.questFinishIds?.length || page.mergeRecipes.length !== 1 ||
      !page.text.includes(merge.shop) || signature(recipe) !== signature(route.directMaterials) ||
      (shop && (!offer || signature(recipe) !== signature(offer.materials)))) {
    throw Error('Batch 023 Merge recipe mismatch: ' + item.id);
  }
  route.directMaterials = route.directMaterials.map(row => ({ ...row, source: merge.source }));
  route.materialTree = allOf(route.directMaterials);
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: merge.source };
  route.ingredientApplicability = {
    questIngredients: 'not_applicable', source: merge.source,
    reason: 'Nhận vật phẩm bằng giao dịch Merge. Quest kiếm nguyên liệu nằm ở các bước trước.',
  };
  if (merge.location) Object.assign(route, { location: merge.location, mapCommand: merge.map, npc: merge.npc });
  route.completionTasks = (route.completionTasks || []).map(task => ({
    ...task, shop: merge.shop, npc: merge.npc ?? task.npc, map: merge.map ?? task.map,
    source: merge.source, rows: route.directMaterials,
  }));
  const cost = route.directMaterials.map(row => row.name + ' ×' + row.quantity).join(', ');
  const description = merge.map
    ? 'Gặp ' + merge.npc + ' tại ' + merge.map + ', mở ' + merge.shop + ' và nộp ' + cost + '.'
    : 'Mở Nulgath Diamond Shop qua Klunk ở /join underworld và nộp ' + cost + '.';
  if (item.id === 'sin-of-the-warlord-cleavers') {
    const single = items.get('sin-of-the-warlord-cleaver').acquisitionRoutes.find(route => route.id === 'wiki-location');
    const blade = route.directMaterials.find(row => row.itemId === 'sin-of-the-warlord-cleaver');
    if (blade?.quantity !== 1) throw Error('Batch 023 dual Cleavers require one single Cleaver');
    route.materialTotalsComplete = false;
    route.materialPlan = {
      status: 'UNVERIFIED', equivalentCosts: [],
      materials: sumMaterials([{ rows: single.directMaterials }, {
        rows: route.directMaterials.filter(row => row !== blade),
      }]),
      gaps: [{ reason: 'UPSTREAM_MATERIAL_SOURCES_NOT_SELECTED' }],
    };
    setGuide(route, merge.source, description, [single.description, description]);
  } else {
    setGuide(route, merge.source, description);
  }
}

function checkedQuest(registry, page, id, item, rewardType) {
  const quest = registry.quests[id];
  const panel = page.quests.find(panel => panel.sectionIdentity === quest?.sectionIdentity);
  if (!panel?.[rewardType].some(reward => reward.wikiUrl === item.wikiUrl) ||
      panel.name !== quest.quest || !panel.required.length || signature(panel.required) !== signature(quest.rows)) {
    throw Error('Batch 023 quest panel mismatch: ' + id);
  }
  return { quest, panel };
}

function recoverReaper(item, registry, page) {
  const route = item.acquisitionRoutes.find(route => route.id === 'wiki-reviewed-quest');
  const ids = route.questFinishIds;
  const hammer = route.questWorkflowIds.find(id => id.endsWith(':the-soul-forge-hammer-unlock-soul-forge'));
  if (!registry.quests[hammer] || ids.length !== 3) throw Error('Batch 023 Reaper quest count mismatch');
  route.questOptions = ids.map(id => {
    const { quest, panel } = checkedQuest(registry, page, id, item, 'randomRewards');
    if (!panel.ownedItems.some(row => row.name === 'Soulforge Hammer')) {
      throw Error('Batch 023 Reaper ownership gate changed');
    }
    if (quest.quest === 'Undead Legion Member Special') {
      quest.preconditions = [...new Set([...quest.preconditions, 'Legend membership required.'])];
    }
    quest.rows = quest.rows.map(row => ({ ...row, itemId: row.itemId || materialId(row.name) }));
    return { name: quest.quest, questId: id, workflowIds: [hammer, id], directMaterials: quest.rows };
  });
  route.questGraph = route.questWorkflowIds.map(questId => ({
    questId, source: page.url,
    role: questId === hammer ? 'materialPrerequisite' : 'directAcquisition', display: 'stepper',
  }));
  route.materialTree = {
    kind: 'anyOf', requiredChoices: 1,
    requirements: route.questOptions.map(option => ({ ...allOf(option.directMaterials), questId: option.questId })),
  };
  const errors = validateMaterials(route.materialTree);
  if (errors.length) throw Error(errors.join('; '));
  route.isolationStatus = 'VERIFIED_DIRECT';
  route.prerequisites = [{ value: 'Giữ Soulforge Hammer trong túi.', source: page.url }];
  route.materialTotalsComplete = false;
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: page.url };
  setGuide(route, page.url, 'Giữ Soulforge Hammer và gặp Dage the Evil ở /join underworld. Obsidian Mining và Soul Forgery đều có cơ hội thưởng Reaper’s Oath. Undead Legion Member Special là lựa chọn dành cho Legend. Chi phí ghi theo từng lượt.');
}

function recoverHelm(item, registry, page) {
  const route = item.acquisitionRoutes.find(route => route.id === 'quest');
  const { quest, panel } = checkedQuest(registry, page, route.questFinishIds[0], item, 'fixedRewards');
  quest.npc = 'Gravelyn';
  route.npc = quest.npc;
  route.location = quest.location;
  route.directMaterials = quest.rows.map(row => ({ ...row, itemId: materialId(row.name) }));
  route.materialTree = allOf(route.directMaterials);
  route.materialTotalsComplete = false;
  route.isolationStatus = 'VERIFIED_DIRECT';
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: page.url };
  route.prerequisites = panel.requirements.map(value => ({ value, source: page.url }));
  setGuide(route, page.url, 'Ở level 70 trở lên, hoàn thành AQW: Zombies và giữ Royal ShadowScythe Blade. Gặp Gravelyn tại /join shadowfall để nộp Gravelyn’s DoomFire Token và Lore’s Champion Seal cho quest Sepulchure’s Helm.');

  const shops = [
    ['sdka-gift', 'SDKA Gift', 'Shadowfall', '/join shadowfall', 'Gravelyn', 'Giữ Sepulchure’s DoomKnight Armor trong túi rồi mở SDKA Gift ở Gravelyn.'],
    ['sepulchure-shadowscythe-armor', 'Sepulchure Shadowscythe Armor', 'Book of Lore', null, null, 'Mở shop bằng quyền truy cập đã có từ ShadowScythe Sublimated Armor T-Shirt của HeroMart. Wiki ghi điều kiện mở shop hiện không còn mua được.'],
    ['toy-sepulchure-shop', 'Toy Sepulchure Shop', 'Book of Lore', null, null, 'Mở shop bằng quyền truy cập đã có từ Sepulchure Action Figure của HeroMart hoặc Toys“R”Us. Wiki xếp shop vào nhóm pseudo-rare.'],
  ];
  for (const [id, shop, location, mapCommand, npc, requirement] of shops) {
    const source = wiki + id;
    const option = {
      id, method: 'Shop', regionId: null, location, mapCommand, npc, steps: [],
      sources: [{ url: item.wikiUrl, label: 'AQW Wiki · vật phẩm', sourceType: 'wiki' }],
      purchase: { amount: 0, currency: 'ACs' },
      prerequisites: [{ value: requirement, source }],
    };
    setGuide(option, source, requirement + ' Nhận Sepulchure’s Original Helm với giá 0 AC.');
    option.completionTasks = [{
      id: id + '-receipt', title: 'Nhận Sepulchure’s Original Helm', shop, npc,
      map: mapCommand, source, rows: [], purchase: option.purchase,
    }];
    item.acquisitionRoutes.push(option);
  }
}

function recoverRadiantGoddess(item, registry, page) {
  const route = item.acquisitionRoutes.find(route => route.id === 'ultra-route-radiant-goddess-of-war');
  const { quest, panel } = checkedQuest(registry, page, route.questFinishIds[0], item, 'fixedRewards');
  if (signature(panel.required) !== signature(route.directMaterials)) {
    throw Error('Batch 023 Radiant Goddess quest cost mismatch');
  }
  item.availability = 'available';
  item.fieldEvidence.availability = page.url;
  item.unknownFields = (item.unknownFields || []).filter(field => field !== 'availability');
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: page.url };
  route.materialTree = allOf(route.directMaterials);
  route.prerequisites = [
    { value: 'Hoàn thành Your Hero để vào Ultra Speaker.', source: wiki + 'ultra-speaker' },
    ...panel.requirements.map(value => ({ value, source: page.url })),
  ];
  setGuide(route, page.url, 'Đến Vohu ở /join ultraspeaker khi đạt level 100 và đã có các vật phẩm mở quest. Nộp ' +
    quest.rows.map(row => row.name + ' ×' + row.quantity).join(', ') + ' cho quest The Goddess of War.');
}

export function applyBatch023FarmRecovery(items, registry, review) {
  const byId = new Map(items.map(item => [item.id, item]));
  const pages = new Map(loadVerifiedFarmPages([
    ...Object.values(review.items), ...Object.values(review.quests), ...Object.values(review.shops),
  ]).map(page => [page.url, page]));

  for (const [id, evidence] of Object.entries(review.items)) {
    const item = byId.get(id);
    const page = pages.get(evidence.url);
    if (item?.wikiUrl !== page.url) throw Error('Batch 023 item identity mismatch: ' + id);
    item.lastChecked = review.reviewedAt;
    item.fieldEvidence = { ...item.fieldEvidence };
    const raw = readFileSync(page.sourceFile, 'utf8');
    const tags = raw.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
    const membership = tags.includes('>legend</a>') ? 'member'
      : tags.includes('>freeplayer</a>') ? 'non-member' : null;
    const level = page.text.match(/^Base Level: (\d+)$/m)?.[1];
    const rarity = page.text.match(/^Rarity: (.+ Rarity)$/m)?.[1];
    for (const [field, value] of Object.entries({ membership, level: level && Number(level), rarity })) {
      if (!value) continue;
      item[field] = value;
      item.fieldEvidence[field] = page.url;
      item.unknownFields = (item.unknownFields || []).filter(unknown => unknown !== field);
    }
    if (evidence.boosts) {
      if (!page.text.includes(evidence.boostExcerpt)) throw Error('Batch 023 boost source changed: ' + id);
      item.boosts = evidence.boosts.map(boost => ({
        ...boost, scope: 'equipped', source: page.url, sourceHash: page.sourceHash,
      }));
      item.boostReviewStatus = 'verified';
      item.fieldEvidence.boosts = page.url;
    } else if (item.boostReviewStatus === 'none') {
      item.boostReviewStatus = 'unverified';
      delete item.fieldEvidence.boosts;
    }
    if (evidence.merge) {
      recoverMerge(item, page, evidence.merge, review.shops[evidence.merge.source.split('/').at(-1)], byId);
    }
  }
  recoverReaper(byId.get('reaper-s-oath'), registry, pages.get(wiki + 'dage-the-evil-s-quests'));
  recoverHelm(byId.get('sepulchure-s-original-helm'), registry, pages.get(wiki + 'gravelyn-s-quests'));
  recoverRadiantGoddess(byId.get('radiant-goddess-of-war'), registry, pages.get(wiki + 'vohu-s-quests'));
}
