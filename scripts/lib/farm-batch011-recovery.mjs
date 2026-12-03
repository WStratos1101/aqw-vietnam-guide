import { readFileSync } from 'node:fs';
import { loadVerifiedFarmPages } from './farm-review-parser.mjs';
import { materialId } from '../../src/lib/material-requirements.mjs';

const coldHeartedId = 'abel-s-quests:cold-hearted';
const recipeKey = rows => rows.map(row => `${materialId(row.name)}:${row.quantity}`).sort().join('|');
const bonusTerms = {
  gold: 'gold', experience: 'xp', reputation: 'rep', classPoints: 'class points',
};

function addSources(route, ...urls) {
  const citations = urls.map(url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' }));
  route.sources = [...new Map([...(route.sources || []), ...citations].map(row => [row.url, row])).values()];
}

function updateItem(item, record, page) {
  const { url, snapshot, boosts, descriptionVi } = record;
  const html = snapshot && readFileSync(snapshot.sourceFile, 'utf8');
  const title = html?.match(/<title>([^<]+)<\/title>/)?.[1].replaceAll('&#039;', "'");
  if (snapshot && title !== `${item.name} - AQW`)
    throw new Error(`Batch 011 snapshot title differs from item: ${record.id}`);
  const tags = html?.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1];
  const membership = tags?.includes('>freeplayer</a>') ? 'non-member'
    : tags?.includes('>legend</a>') ? 'member' : undefined;
  if (membership) {
    item.membership = membership;
    item.fieldEvidence = { ...item.fieldEvidence, membership: url };
  }
  if (item.id === 'golden-hanzo-void') {
    // The exact live item page carries the freeplayer tag.
    item.fieldEvidence = { ...item.fieldEvidence, membership: url };
  }
  const level = page?.text.match(/^Base Level:\s*(\d+)$/m);
  if (level) {
    item.level = Number(level[1]);
    item.fieldEvidence = { ...item.fieldEvidence, level: url };
  }
  if (boosts?.length) {
    for (const boost of boosts) {
      const targets = boost.targets || ['all'];
      const phrase = targets.join('(?:, | and )');
      const detail = boost.kind.startsWith('damage')
        ? `more damage to (?:${phrase} monsters|${phrase}s\\b)`
        : `(?:more|bonus to) [^.%]*\\b${bonusTerms[boost.kind]}\\b`;
      if (!new RegExp(`${boost.percent}% ${detail}`, 'i').test(page.text))
        throw new Error(`Batch 011 boost differs from source: ${record.id}/${boost.kind}`);
    }
    item.boosts = boosts.map(boost => ({
      ...boost, scope: 'equipped', source: url, sourceHash: snapshot.sourceHash,
    }));
    item.boostReviewStatus = 'verified';
    item.fieldEvidence = { ...item.fieldEvidence, boosts: url };
  } else if (item.boostReviewStatus === 'none') {
    // The source does not make an explicit statement about the absence of a boost.
    item.boostReviewStatus = 'unverified';
  }
  if (descriptionVi) {
    item.descriptionVi = descriptionVi;
    item.fieldEvidence = { ...item.fieldEvidence, descriptionVi: url };
    item.unknownFields = item.unknownFields?.filter(field => field !== 'descriptionVi');
  }
  if (item.availability === 'rare' || item.availability === 'seasonal') {
    item.fieldEvidence = { ...item.fieldEvidence, availability: url };
  }
}

function verifyMerge(route, record, pages, goldenHanzo) {
  const inputs = recipeKey(route.directMaterials || []);
  let proofUrl = record.url;
  if (record.id === 'golden-hanzo-void') {
    proofUrl = goldenHanzo.shop;
    const expected = goldenHanzo.rows.map(([name, quantity]) => ({ name, quantity }));
    const lines = pages.get(proofUrl)?.text.split('\n') || [];
    const start = lines.indexOf('Golden Hanzo Void');
    const ingredients = lines.slice(start + 1, start + 1 + expected.length);
    const rows = ingredients.map(line => {
      const gold = line.match(/^([\d,]+) Gold$/);
      const item = line.match(/^(.+?) x([\d,]+),?$/);
      return gold ? { name: 'Gold', quantity: Number(gold[1].replaceAll(',', '')) }
        : { name: item?.[1], quantity: Number(item?.[2].replaceAll(',', '')) };
    });
    if (start < 0 || rows.some(row => !row.name) || inputs !== recipeKey(expected) || inputs !== recipeKey(rows))
      throw new Error('Golden Hanzo Void shop recipe differs from source');
    addSources(route, record.url, goldenHanzo.shop, goldenHanzo.location);
    route.guidePaths = [{
      id: 'nulgath-diamond-shop', label: 'Nulgath Diamond Shop', coverage: 'acquisition_only',
      verificationStatus: 'verified',
      steps: [{
        id: 'merge', title: `Nulgath Diamond Shop · ${goldenHanzo.map}`,
        text: 'Mở Nulgath Diamond Shop tại Evil War Nulgath. Chuẩn bị nguyên liệu theo công thức và thêm 100.000 Gold cho một lần đổi.',
        sources: [goldenHanzo.shop, goldenHanzo.location],
      }],
    }];
  } else {
    const matches = pages.get(record.url)?.mergeRecipes.some(({ tree }) =>
      tree?.kind === 'allOf' && recipeKey(tree.requirements) === inputs);
    if (!inputs || !matches)
      throw new Error(`Batch 011 merge recipe differs from source: ${record.id}`);
  }
  route.ingredientApplicability = {
    questIngredients: 'not_applicable', source: proofUrl,
    reason: 'Công thức nhận trực tiếp thuộc Merge Shop. Các quest kiếm nguyên liệu là bước riêng.',
  };
}

function questPanel(pages, quest, name) {
  const page = pages.get(quest?.source);
  const panel = page?.quests.find(candidate => candidate.name === name && candidate.sectionIdentity === quest.sectionIdentity);
  if (!panel || page.sourceHash !== quest.sourceHash || recipeKey(panel.required) !== recipeKey(quest.rows))
    throw new Error(`Batch 011 quest recipe differs from source: ${name}`);
  return panel;
}

function coldHearted(registry, pages, id) {
  const existing = registry.quests[coldHeartedId];
  const panel = questPanel(pages, existing, 'Cold Hearted');
  // This task is shared by the three reward routes. Keep the existing class
  // workflow's selection and turn count independent of these item routes.
  const { fixedRewards, choiceRewards, requirements, ownedItems, npc, location } = panel;
  return {
    ...existing, id, fixedRewards, rewardChoices: choiceRewards, ownedItems, npc, location,
    requirements: [], preconditions: requirements,
    reward: 'Ice-Ninth ×1 và chọn một trong ba phần thưởng Frost SpiritReaver.',
  };
}

function bindQuest(route, record, registry, pages, recovery) {
  const { questId, rewardKind } = record;
  let quest;
  if (questId === recovery.lynariaQuest.id) {
    quest = structuredClone(recovery.lynariaQuest);
    const page = pages.get(quest.source);
    const panel = page?.quests.find(candidate => candidate.sectionIdentity === quest.sectionIdentity);
    if (panel?.name !== quest.quest || panel.npc !== quest.npc || panel.location !== quest.location ||
        !panel.requirements.some(requirement => requirement.includes('Destroy the Beast')) ||
        recipeKey(panel.required) !== recipeKey(quest.rows) ||
        recipeKey(panel.randomRewards) !== recipeKey(quest.randomRewards))
      throw new Error(`Batch 011 quest panel differs from source: ${questId}`);
    quest.sourceHash = page.sourceHash;
    quest.evidence = quest.evidence.map(evidence => evidence.url === quest.source
      ? { ...evidence, sourceFile: page.sourceFile, sourceHash: page.sourceHash }
      : evidence);
    registry.quests[questId] = quest;
  } else if (questId === coldHeartedId + '-frost-spiritreaver-rewards') {
    quest = coldHearted(registry, pages, questId);
    registry.quests[questId] = quest;
  } else {
    quest = registry.quests[questId];
    const panel = questPanel(pages, quest, route.questReward);
    const rewards = rewardKind === 'rewardChoices' ? panel.choiceRewards : panel.fixedRewards;
    if (!rewards.some(reward => reward.wikiUrl === record.url))
      throw new Error(`Batch 011 quest lacks exact item reward: ${record.id}`);
  }
  if (quest.quest !== route.questReward || !quest[rewardKind]?.some(reward => reward.wikiUrl === record.url))
    throw new Error(`Batch 011 quest reward mismatch: ${record.id}`);

  route.directMaterials = structuredClone(quest.rows);
  route.materialTree = { kind: 'allOf', requirements: route.directMaterials.map(row => ({
    kind: 'item', ...row,
  })) };
  route.questWorkflowIds = [...new Set([...(route.questWorkflowIds || []), quest.id])];
  route.questFinishIds = [...new Set([...(route.questFinishIds || []), quest.id])];
  route.questGraph = [...(route.questGraph || []).filter(node => node.questId !== quest.id),
    { questId: quest.id, role: 'directAcquisition', display: 'stepper', source: quest.source }];
  route.materialTotalsComplete = false;
  route.isolationStatus = 'VERIFIED_DIRECT';
  route.mapCommand = quest.map || route.mapCommand;
  route.npc = quest.npc || route.npc;
  addSources(route, quest.source, ...(quest.evidence || []).map(evidence => evidence.url));

  if (quest.id === recovery.lynariaQuest.id)
    route.description = 'Nộp 10 Crystallized Memory mỗi lượt cho Queen Lynaria. Fiend of Light là phần thưởng ngẫu nhiên, chưa xác định số lượt cần làm.';
  if (quest.id === coldHeartedId + '-frost-spiritreaver-rewards')
    route.description = 'Gặp Abel tại Ice Dungeon. Mỗi lượt Cold Hearted cho Ice-Ninth và được chọn một món trong ba biến thể Frost SpiritReaver.';
  if (record.id === 'fiendlord-s-claymore') {
    route.npc = recovery.fiendshard.npc;
    route.mapCommand = recovery.fiendshard.map;
    route.description = 'Lộ trình lịch sử. FiendLord’s Claymore từng là phần thưởng tự chọn của It Calls to You và đã chuyển thành rare vào 14/07/2020.';
    addSources(route, recovery.fiendshard.url);
  }
}

export function applyBatch011FarmRecovery(items, registry, recovery) {
  if (recovery.records.length !== 20 || new Set(recovery.records.map(record => record.id)).size !== 20)
    throw new Error('Batch 011 requires twenty exact item identities');
  const pages = new Map(loadVerifiedFarmPages([
    ...recovery.pages, ...recovery.records.flatMap(record => record.snapshot ? [record.snapshot] : []),
  ]).map(page => [page.url, page]));

  for (const record of recovery.records) {
    const item = items.find(candidate => candidate.id === record.id);
    const route = item?.acquisitionRoutes.find(candidate => candidate.id === record.routeId);
    const page = pages.get(record.url);
    if (item?.wikiUrl !== record.url || route?.method !== record.method)
      throw new Error(`Batch 011 item identity differs from source: ${record.id}`);
    updateItem(item, record, page);
    if (record.method === 'Merge') verifyMerge(route, record, pages, recovery.goldenHanzo);
    else bindQuest(route, record, registry, pages, recovery);
  }
}
