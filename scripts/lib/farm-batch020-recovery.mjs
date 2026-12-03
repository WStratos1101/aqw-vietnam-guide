import { readFileSync } from 'node:fs';
import { materialId } from '../../src/lib/material-requirements.mjs';
import { loadVerifiedFarmPages, readFarmMergeOffers } from './farm-review-parser.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const sameRecipe = (a, b) => {
  const pairs = rows => rows.map(row => JSON.stringify([row.name, row.quantity])).sort().join('|');
  return pairs(a) === pairs(b);
};

function updateGuide(route, description, links, location, mapCommand, npc) {
  Object.assign(route, { description, location, mapCommand, npc });
  for (const url of links) {
    if (!route.sources.some(source => source.url === url)) {
      route.sources.push({ url, label: 'AQW Wiki', sourceType: 'wiki' });
    }
  }
  const guide = route.guidePaths.find(path => path.id === 'verified-acquisition');
  guide.steps = [{ id: 'acquisition-fact', title: 'Cách nhận', text: description, sources: links }];
}

function saveCosts(route, rows, source, gap) {
  route.directMaterials = rows;
  route.materialTree = { kind: 'allOf', requirements: rows.map(row => ({ ...row, kind: 'item' })) };
  route.materialTotalsComplete = false;
  route.materialPlan = { status: 'UNVERIFIED', materials: rows, equivalentCosts: [], gaps: [gap] };
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: source };
}

function recoverGoliath(items, registry, page) {
  const id = 'dage-the-evil-s-quests:image-of-dage';
  const quest = registry.quests[id];
  const panel = page.quests.find(part => part.sectionIdentity === quest.sectionIdentity);
  if (panel?.name !== 'Image of Dage' || panel.previousQuest || panel.ownedItems.length !== 4 ||
      panel.required.length !== 5 || !sameRecipe(panel.required, quest.rows) ||
      !items.every(item => panel.fixedRewards.some(reward => reward.wikiUrl === item.wikiUrl))) {
    throw Error('Image of Dage source changed');
  }
  const drops = [
    ['Thanatos', '/join shadowblast'], ['Laken', '/join underworld hoặc /join evilwarnul'],
    ['Envy', '/join envy'], ['Wilhelm', '/join darkfortress'], ['Underfiend', '/join darkally'],
  ];
  const rows = panel.required.map((row, index) => ({
    ...row, itemId: materialId(row.name), source: page.url,
    monster: drops[index][0], map: drops[index][1],
  }));
  Object.assign(quest, { npc: 'Dage the Evil', location: 'Underworld', rows, dependencies: [] });
  for (const item of items) {
    const route = item.acquisitionRoutes.find(entry => entry.id === 'wiki-location');
    const owned = panel.ownedItems.map(row => ({ value: 'Giữ ' + row.name + ' trong túi.', source: page.url }));
    updateGuide(route,
      'Gặp Dage the Evil ở /join underworld. Giữ bốn vật phẩm mở quest trong túi, rồi nộp mỗi loại Soul ×1 để nhận cả Hateful Goliath và Hateful Goliaths trong một lượt.',
      [page.url, item.wikiUrl], 'Underworld', '/join underworld', quest.npc);
    route.prerequisites = owned;
    route.questWorkflowIds = [id];
    route.questFinishIds = [id];
    route.questGraph = [{ questId: id, role: 'directAcquisition', display: 'stepper', source: page.url }];
    route.storyPrerequisites = [];
    saveCosts(route, rows, page.url, { itemId: item.id, reason: 'OWNED_PREREQUISITES_NOT_EXPANDED' });
  }
}

function recoverMerge(item, route, shop, npc, location, command) {
  if (route.method !== 'Merge' || route.questFinishIds?.length || !route.directMaterials?.length) {
    throw Error('Expected direct Merge recipe: ' + item.id);
  }
  route.ingredientApplicability = {
    questIngredients: 'not_applicable', source: shop,
    reason: 'Nhận trực tiếp tại shop Merge. Quest kiếm nguyên liệu thuộc các bước riêng.',
  };
  route.fieldEvidence = { ...route.fieldEvidence, directMaterials: shop };
  updateGuide(route, 'Đổi ' + item.name + ' tại ' + location + ' ở ' + command +
    '. Dùng số lượng theo công thức đổi một món.', [shop, item.wikiUrl], location, command, npc);
}

export function applyBatch020FarmRecovery(items, registry, review) {
  const pages = new Map(loadVerifiedFarmPages(Object.values(review.sources))
    .map(page => [page.url.split('/').at(-1), page]));
  const itemsById = new Map(items.map(item => [item.id, item]));
  for (const id of review.items) {
    const item = itemsById.get(id);
    const page = pages.get(id);
    if (item?.wikiUrl !== page.url) throw Error('Batch 020 item identity mismatch: ' + id);
    const raw = readFileSync(page.sourceFile, 'utf8');
    const tags = raw.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
    const membership = tags.includes('>legend</a>') ? 'member' : tags.includes('>freeplayer</a>') ? 'non-member' : null;
    const rarity = page.text.match(/^Rarity: (.+)$/m)?.[1];
    const level = page.text.match(/^Base Level: (\d+)$/m)?.[1];
    item.fieldEvidence = { ...item.fieldEvidence };
    item.lastChecked = review.reviewedAt;
    for (const [field, value] of Object.entries({ membership, rarity, level: level && Number(level) })) {
      if (!value) continue;
      item[field] = value;
      item.fieldEvidence[field] = page.url;
      item.unknownFields = (item.unknownFields || []).filter(unknown => unknown !== field);
    }
    const boost = review.boosts[id];
    if (boost) {
      if (!page.text.includes(boost.text)) throw Error('Batch 020 boost source changed: ' + id);
      item.boosts = boost.values.map(value => ({ ...value, source: page.url, sourceHash: page.sourceHash, scope: 'equipped' }));
      item.boostReviewStatus = 'verified';
      item.fieldEvidence.boosts = page.url;
    } else if (item.boostReviewStatus === 'none') {
      // The cached item pages do not affirm the absence of a passive item boost.
      item.boostReviewStatus = 'unverified';
      delete item.fieldEvidence.boosts;
    } else if (id === 'higure' && item.boosts?.length === 5 &&
        item.boosts.every(value => value.source === page.url && value.sourceHash === page.sourceHash)) {
      item.boostReviewStatus = 'verified';
      item.fieldEvidence.boosts = page.url;
    }
  }

  recoverGoliath(['hateful-goliath', 'hateful-goliaths'].map(id => itemsById.get(id)),
    registry, pages.get('dage-the-evil-s-quests'));
  const harvest = pages.get('harvest-merge');
  const pumpkins = ['headless-pumpkin-cape', 'headless-pumpkin-s-head'].map(id => itemsById.get(id));
  const offers = readFarmMergeOffers(readFileSync(harvest.sourceFile, 'utf8'), harvest.url,
    new Set(pumpkins.map(item => item.wikiUrl)));
  for (const item of pumpkins) {
    const route = item.acquisitionRoutes[0];
    if (!sameRecipe(offers.get(item.wikiUrl).materials, route.directMaterials)) {
      throw Error('Harvest Merge recipe mismatch: ' + item.id);
    }
    recoverMerge(item, route, harvest.url, 'Samba', 'Harvest Merge', '/join feast');
  }
  const higure = itemsById.get('higure');
  const higureRoute = higure.acquisitionRoutes[0];
  const recipes = pages.get('higure').mergeRecipes;
  if (!recipes.some(recipe => sameRecipe(recipe.tree.requirements, higureRoute.directMaterials))) {
    throw Error('Higure recipe mismatch');
  }
  recoverMerge(higure, higureRoute, wiki + 'deep-trobble-shop', 'Lucia', 'Deep Trobble Shop', '/join pirates');

  const naval = itemsById.get('heroic-naval-commander');
  const shop = wiki + 'tlapd-yarrr-ly-shop';
  if (!pages.get(naval.id).text.includes('Price: 2,000 AC') || naval.acquisitionRoutes[0].purchase?.amount !== 2000) {
    throw Error('Heroic Naval Commander price changed');
  }
  naval.membership = 'non-member';
  naval.fieldEvidence.membership = shop;
  updateGuide(naval.acquisitionRoutes[0],
    'Trong sự kiện Talk Like a Pirate Day, đến Lolosia ở /join pirates và mua class tại TLaPD YARRR’LY Shop với giá 2.000 AC.',
    [shop, naval.wikiUrl], 'TLaPD YARRR’LY Shop - Lolosia', '/join pirates', null);

  const caladbolg = itemsById.get('hollowborn-caladbolg');
  const route = caladbolg.acquisitionRoutes[0];
  const altar = pages.get('altar-of-the-hollowborn-caladbolg-s-quests');
  const panel = altar.quests.find(part => part.name === 'Pay Homage to Caladbolg (Again)');
  if (!panel || !sameRecipe(route.directMaterials, panel.required) || panel.ownedItems.length !== 2 ||
      !panel.randomRewards.some(reward => reward.wikiUrl === caladbolg.wikiUrl)) {
    throw Error('Pay Homage to Caladbolg (Again) source changed');
  }
  route.prerequisites = panel.ownedItems.map(row => ({ value: 'Giữ ' + row.name + ' trong túi.', source: altar.url }));
  updateGuide(route, 'Đặt Altar Of the Hollowborn Caladbolg trong nhà và bấm vào altar để nhận quest. Mỗi lượt nộp 5 Legion Token và 1 Hollow Soul (Misc). Hollowborn Caladbolg là phần thưởng ngẫu nhiên.',
    [altar.url, caladbolg.wikiUrl], 'Nhà có Altar Of the Hollowborn Caladbolg', null, 'Altar Of the Hollowborn Caladbolg');
  const rows = route.directMaterials.map(row => ({ ...row, source: altar.url }));
  saveCosts(route, rows, altar.url, { itemId: caladbolg.id, reason: 'RANDOM_REWARD' });
}
