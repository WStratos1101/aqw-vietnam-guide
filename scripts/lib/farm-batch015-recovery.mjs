import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { parseFarmReviewPage, readFarmMergeOffers } from './farm-review-parser.mjs';
import { planAcquisitions } from '../../src/lib/farm-acquisition-plan.mjs';

const wiki = 'https://aqwwiki.wikidot.com/';
const link = slug => wiki + slug;
const cite = url => ({ url, label: 'AQW Wiki', sourceType: 'wiki' });
const signature = rows => rows.map(row => `${row.wikiUrl}:${row.quantity}`).sort().join('|');
const slug = row => row.wikiUrl?.slice(wiki.length) || row.itemId;
const treeFor = rows => ({ kind: 'allOf', requirements: rows.map(row =>
  ({ ...row, kind: 'item', itemId: slug(row) })) });
const needsSource = itemId => ({ itemId, reason: 'UNVERIFIED_SOURCE' });

function readSnapshot(proof) {
  const bytes = readFileSync(proof.path);
  if (createHash('sha256').update(bytes).digest('hex') !== proof.sha256)
    throw new Error('Batch 015 source changed: ' + proof.path);
  const html = bytes.toString('utf8');
  return { html, ...parseFarmReviewPage(html, proof.url) };
}

function verifyItem(item, record, page, recovery) {
  const title = page.html.match(/<title>([^<]+) - AQW<\/title>/)?.[1]
    .replace(/&#0*39;|&apos;/g, "'").replaceAll('&amp;', '&');
  if (item.wikiUrl !== record.url || title !== item.name) throw new Error('Batch 015 identity mismatch: ' + item.id);
  const tags = page.html.match(/<div class="page-tags">([\s\S]*?)<\/div>/)?.[1] || '';
  const membership = ['freeplayer', 'freeplayerpet', 'legendarea-free'].some(tag => tags.includes(`>${tag}</a>`))
    ? 'non-member' : tags.includes('>legend</a>') ? 'member' : null;
  if (!membership) throw new Error('Batch 015 membership evidence missing: ' + item.id);
  item.membership = membership;
  item.rarity = page.text.match(/^Rarity: (.+)$/m)?.[1];
  item.lastChecked = recovery.checkedAt;
  item.fieldEvidence = { ...item.fieldEvidence, membership: record.url, rarity: record.url, description: record.url };
  const level = page.text.match(/^Base Level: (\d+)$/m)?.[1];
  if (level) {
    item.level = Number(level);
    item.fieldEvidence.level = record.url;
  }
  if (record.boost) {
    const { kinds, percent, targets } = record.boost;
    const matches = targets
      ? page.text.split('\n').some(line => {
        const match = line.match(/^When equipped, this item does (\d+)% more damage to (.+) monsters\.$/);
        return Number(match?.[1]) === percent &&
          match[2].replace(/\band\b|,/g, '').split(/\s+/).filter(Boolean).join('|') === targets.join('|');
      })
      : page.text.includes(item.id === 'bright-paragon-pet' ? `gives ${percent}% more rep when equipped`
        : `provides a ${percent}% bonus to Class Points, EXP, Gold, and Reputation`);
    if (!matches) throw new Error('Batch 015 boost evidence mismatch: ' + item.id);
    item.boosts = kinds.map(kind => ({ kind, percent, ...(targets && { targets }), scope: 'equipped',
      source: record.url, sourceHash: record.sha256 }));
    item.boostReviewStatus = 'verified';
    item.fieldEvidence.boosts = record.url;
  } else if (item.id === 'candy-corn-crusher') {
    const { path, line } = recovery.candyNoBoost;
    const entry = readFileSync(path, 'utf8').split(/\r?\n/)[line - 1];
    if (!entry?.includes('Candy Corn Crusher set (không có boost)'))
      throw new Error('Batch 015 Candy Corn Crusher guide evidence changed');
    item.boostReviewStatus = 'none';
    item.fieldEvidence.boosts = `${path}#L${line}`;
  } else if (item.boostReviewStatus === 'none') {
    item.boostReviewStatus = 'unverified';
    delete item.fieldEvidence.boosts;
  }
}

function setGuide(route, { location, npc, map, text, sources, preconditions = [], steps = [] }) {
  const guide = route.guidePaths.find(path => path.id === 'verified-acquisition');
  if (!guide) throw new Error('Missing Batch 015 acquisition guide: ' + location);
  route.sources = [...new Map([...route.sources, ...sources.map(cite)].map(source => [source.url, source])).values()];
  route.location = location;
  route.npc = npc;
  route.mapCommand = map;
  route.description = text;
  guide.steps = [{ id: 'acquisition-fact', title: location, text, sources }, ...steps,
    ...guide.steps.filter(step => step.id !== 'acquisition-fact')];
  if (route.completionTasks) route.completionTasks = route.completionTasks.map(task => ({
    ...task, source: sources[0], location, npc, map, preconditions, shopAccess: text,
    ...(route.directMaterials?.length && { rows: route.materialTree.requirements }),
  }));
}

function setDirect(route, rows) {
  route.directMaterials = rows;
  route.materialTree = treeFor(rows);
}

function setPlan(route, definitions, itemId, gaps = []) {
  const result = planAcquisitions([{ itemId, quantity: 1 }], definitions);
  if (!result.complete) throw new Error('Invalid Batch 015 material graph: ' + itemId);
  const byId = new Map(Object.values(definitions).flatMap(definition =>
    definition.materialTree.requirements.map(row => [row.itemId, row])));
  route.materialTotalsComplete = !gaps.length;
  route.materialPlan = { status: gaps.length ? 'UNVERIFIED' : 'VERIFIED_PLAN',
    materials: result.totals.map(row => ({ ...byId.get(row.itemId), ...row })),
    gaps, equivalentCosts: [] };
}

const definitionFor = (id, rows) => ({ id, status: 'verified',
  rewards: [{ itemId: id, quantity: 1 }], materialTree: treeFor(rows) });

const material = (id, name, quantity, source) => ({ itemId: id, name, quantity, source,
  ...(id !== 'gold' && { wikiUrl: link(id) }) });

function markMerge(route, source, reason = 'The direct receipt is a listed shop merge.') {
  route.ingredientApplicability = { questIngredients: 'not_applicable', source, reason };
}

const kitIds = ['basic-weapon-kit', 'advanced-weapon-kit', 'ultimate-weapon-kit'];

function addDestinyRoute(item, route, offers, pages) {
  const source = link('light-merge');
  const offer = offers.get(item.wikiUrl);
  if (!offer || signature(offer.materials) !== signature(route.directMaterials)) throw new Error('Light Merge mismatch: ' + item.id);

  const selected = new Map();
  function select(url) {
    const next = offers.get(url);
    if (!next || selected.has(url)) return;
    selected.set(url, next);
    for (const row of next.materials) select(row.wikiUrl);
  }
  select(item.wikiUrl);
  const needs = [...new Set([...selected.values()].flatMap(node =>
    node.materials.filter(row => !selected.has(row.wikiUrl)).map(slug)))];
  const kits = kitIds.filter(id => needs.includes(id)).map(id => {
    const panel = pages['artix-s-quests'].quests.find(quest => quest.fixedRewards.some(row => slug(row) === id));
    if (!panel?.required.length || !panel.requirements.length) throw new Error('Missing Batch 015 kit panel: ' + id);
    return { id, title: panel.name,
      text: `Gặp Artix tại /join necropolis. ${panel.requirements.join(' ')} Mỗi lượt nhận một kit. Nộp ${panel.required.map(row => `${row.name} ×${row.quantity}`).join(', ')}.`,
      sources: [link('artix-s-quests'), link(id)] };
  });
  const definitions = Object.fromEntries([...selected].map(([url, node]) =>
    [url.slice(wiki.length), definitionFor(url.slice(wiki.length), node.materials)]));
  const mergeSteps = [...selected].reverse().filter(([url]) => url !== item.wikiUrl).map(([url, node]) => ({
    id: url.slice(wiki.length), title: node.name,
    text: node.materials.map(row => `${row.name} ×${row.quantity}`).join(', '), sources: [source, url],
  }));
  setDirect(route, offer.materials);
  setPlan(route, definitions, item.id, needs.map(needsSource));
  markMerge(route, source, 'The direct receipt is a shop merge. Weapon kit quests supply ingredients upstream.');
  setGuide(route, { location: 'Light Merge - Necropolis', npc: 'Artix', map: '/join necropolis',
    text: `Gặp Artix tại /join necropolis và đổi ${item.name} tại Light Merge. Tổng hiện cộng các bậc vũ khí trong shop. Nguồn kit, kim loại và orb/aura có bước riêng.`,
    sources: [source, link('necropolis'), item.wikiUrl], steps: [...kits, ...mergeSteps] });

  if (!item.id.startsWith('blinding-')) return;
  const book = link('blinding-light-of-destiny-shop');
  const gate = link('get-your-blinding-light-of-destiny');
  const bookPage = pages['blinding-light-of-destiny-shop'];
  const price = bookPage.shopRows.find(row => row.url === item.wikiUrl)?.purchase;
  if (price?.amount !== 0 || price.currency !== 'ACs' || !bookPage.text.includes('Must have Get Your Blinding Light of Destiny in your inventory'))
    throw new Error('Batch 015 Book of Lore alternative mismatch: ' + item.id);
  const title = 'Destiny is Blinding - Book of Lore';
  const condition = 'Có Get Your Blinding Light of Destiny trong túi đồ.';
  const text = `${condition} Mở Destiny is Blinding trong Book of Lore và nhận ${item.name} với giá 0 AC.`;
  const sources = [book, gate];
  item.acquisitionRoutes.push({ id: 'book-of-lore', method: 'Shop', regionId: route.regionId, location: title,
    purchase: price, description: text, steps: [], sources: sources.map(cite),
    completionTasks: [{ id: `receive-${item.id}-book-of-lore`, quest: null, title, location: title,
      source: book, purchase: price, shopAccess: text, preconditions: [condition], rows: [], reward: item.name }],
    prerequisites: [{ value: condition, source: gate }],
    guidePaths: [{ id: 'verified-acquisition', label: 'Cách nhận ngắn', coverage: 'acquisition_only',
      verificationStatus: 'verified', steps: [{ id: 'acquisition-fact', title, text, sources }] }],
    ingredientApplicability: { directMaterials: 'not_applicable', questIngredients: 'not_applicable', source: book,
      reason: 'A 0 AC purchase with an inventory gate. No material is consumed.' },
  });
}

const candyDrops = {
  'goredon-s-zard-sauce': ['Goredon Rampage (Monster)', '/join feastboss'],
  'harvest-golem-parfait': ['Harvest Golem', '/join feastwarevil'],
  'ultra-turdrakogiblet': ['Ultra Turdrakolich', '/join killerkitchen'],
  'wretched-rider-meat': ['Wretched Rider', '/join dullahan'],
};
const celestialDrops = {
  'sapphire-orb': ['Legion Lich Lord (Monster)', '/join frozenlair'],
  'rumors-of-the-celestial-commander': ['Diabolical Warlord', '/join lostruinswar'],
  'starlit-journal-page-1-scraps': ['Animus of Ice (Level 35)', '/join iceplane'],
  'starlit-journal-page-2-scraps': ['Ivoliss (Monster)', '/join ivoliss'],
  'starlit-journal-page-3-scraps': ['Nightbane', '/join voidnightbane'],
  'starlit-journal-page-4-scraps': ['Ultra SN.O.W.', '/join extinction'],
  'map-of-the-celestial-seas': ['Empowered Prime', '/join starsinc'],
  'coffer-of-the-stars': ['Archfiend Dragonlord (Monster)', '/join underlair'],
};
function withDrops(rows, drops) {
  return rows.map(row => {
    const drop = drops[slug(row)];
    return drop ? { ...row, source: row.wikiUrl, monster: drop[0], map: drop[1] } : row;
  });
}

function applyCelestial(item, route, registry, page) {
  const id = 'barnaby-s-quest:sailor-of-the-celestial-skies';
  const quest = registry.quests[id];
  const panel = page.quests.find(entry => entry.name === 'Sailor of the Celestial Skies');
  if (route.method !== 'Quest' || !route.questWorkflowIds.includes(id) || quest.sectionIdentity !== panel?.sectionIdentity ||
      !panel.choiceRewards.some(reward => reward.wikiUrl === item.wikiUrl) || !panel.requirements.includes('Must be Level 80.') ||
      signature(quest.rows) !== signature(panel.required) || quest.map !== '/join pirates')
    throw new Error('Batch 015 Barnaby proof mismatch: ' + item.id);
  const source = link('barnaby-s-quest');
  const rows = withDrops(quest.rows, celestialDrops).map(row => ({ ...row, itemId: slug(row) }));
  setDirect(route, rows);
  route.farmTasks = route.farmTasks.map(task => task.quest === quest.quest ? { ...task, rows } : task);
  setPlan(route, { [item.id]: definitionFor(item.id, rows) }, item.id);
  setGuide(route, { location: 'Lolosia', npc: 'Barnaby', map: '/join pirates',
    text: `Từ cấp 80, nhận Sailor of the Celestial Skies ở Barnaby tại /join pirates. Mỗi lượt chỉ chọn một món. Muốn lấy cả Hat và Back Blade, nộp đủ một bộ nguyên liệu cho mỗi lượt.`,
    sources: [source, link('lolosia'), item.wikiUrl] });
}

function applyMerge(item, route, record, snapshots, pages) {
  const source = link(record.shop);
  const direct = route.directMaterials;
  const shopSource = snapshots[record.shop];
  const offer = shopSource && readFarmMergeOffers(pages[record.shop].html, source, new Set([item.wikiUrl])).get(item.wikiUrl);
  if (shopSource && (!offer || signature(offer.materials) !== signature(direct)))
    throw new Error('Batch 015 shop recipe mismatch: ' + item.id);
  markMerge(route, source);
  if (record.shop === 'pvp-trophy-shop') {
    const trophy = count => material('combat-trophy', 'Combat Trophy', count, link('combat-trophy'));
    const defs = { [item.id]: definitionFor(item.id, direct.map(row => slug(row) === 'combat-trophy' ? trophy(row.quantity) : row)),
      'basic-war-sword': definitionFor('basic-war-sword', [trophy(50)]),
      'steel-afterlife': definitionFor('steel-afterlife', [trophy(50)]) };
    setPlan(route, defs, item.id);
    setGuide(route, { location: 'PvP Trophy Shop - Game Menu', npc: null, map: null,
      text: 'Mở PvP Trophy Shop từ Game Menu. Đổi Basic War Sword và Steel Afterlife với 50 Combat Trophy mỗi món, rồi dùng hai món và 500 Combat Trophy để merge. Cần 600 Combat Trophy từ kho trống. Bước merge kiếm yêu cầu Membership. Đường quest Dumoose đã Rare.',
      preconditions: ['Membership'], sources: [source, link('combat-trophy'), item.wikiUrl] });
  } else if (record.shop === 'nulgath-diamond-shop') {
    setPlan(route, { [item.id]: definitionFor(item.id, direct) }, item.id, direct.map(row => needsSource(slug(row))));
    setGuide(route, { location: 'Nulgath Diamond Shop - Underworld', npc: 'Klunk', map: '/join underworld',
      text: 'Gặp Klunk ở /join underworld và đổi trong Nulgath Diamond Shop. Cùng shop có tại những địa điểm khác Wiki liệt kê, gồm Event Hub theo mùa.',
      sources: [source, link('underworld'), item.wikiUrl] });
  } else if (record.shop === 'doom-merge-1') {
    const rows = direct.map(row => slug(row) === 'dark-spirit-orb' ? { ...row, quantity: 20, source } : row);
    if (!direct.some(row => slug(row) === 'dark-spirit-orb' && row.quantity === 15))
      throw new Error('Batch 015 Broadsword source conflict changed');
    const forge = link('calamitous-chromium-of-doom');
    const defs = { [item.id]: definitionFor(item.id, rows), 'calamitous-chromium-of-doom': definitionFor('calamitous-chromium-of-doom', [
      material('corrupt-spirit-orb', 'Corrupt Spirit Orb', 5, forge),
      material('ominous-aura', 'Ominous Aura', 2, forge),
      material('calamitous-chromium', 'Calamitous Chromium', 1, forge),
    ]) };
    setDirect(route, rows);
    setPlan(route, defs, item.id, [{ itemId: 'dark-spirit-orb', reason: 'SOURCE_CONFLICT' }, needsSource('doomsquire-weapon-kit'),
      needsSource('calamitous-chromium'), needsSource('diabolical-aura'), needsSource('ominous-aura'), needsSource('corrupt-spirit-orb')]);
    setGuide(route, { location: 'Doom Merge (1) - Necropolis', npc: 'Vayle', map: '/join necropolis',
      text: 'Gặp Vayle tại /join necropolis, cần Membership. Bảng Doom Merge và Farming Item Guide ghi 20 Dark Spirit Orb, còn trang vật phẩm ghi 15. Kế hoạch dùng 20 theo bảng shop, số lượng trong game còn cần đối chiếu.',
      preconditions: ['Membership'], sources: [source, item.wikiUrl, forge, link('necropolis')] });
  } else if (record.shop === 'harvest-merge') {
    const rows = withDrops(direct, candyDrops);
    setDirect(route, rows);
    setPlan(route, { [item.id]: definitionFor(item.id, rows),
      'gold-voucher-25k': definitionFor('gold-voucher-25k', [material('gold', 'Gold', 25000, source)]) }, item.id);
    setGuide(route, { location: 'Harvest Merge - Feast', npc: 'Samba', map: '/join feast',
      text: 'Trong sự kiện Harvest Day, gặp Samba tại /join feast. Mua bốn Gold Voucher 25k với tổng 100.000 Gold. Thu bốn loại vật phẩm rơi trong bảng nguyên liệu rồi đổi bộ giáp.',
      preconditions: ['Harvest Day'], sources: [source, link('feast'), ...rows.map(row => row.wikiUrl)] });
  } else if (record.shop === 'colossal-wares') {
    // The Lich Class requirement belongs to a different offer in Colossal Wares.
    const wrongGate = 'grimskull-noxus-quests:lich-class';
    route.questWorkflowIds = route.questWorkflowIds.filter(id => id !== wrongGate);
    route.questFinishIds = route.questFinishIds.filter(id => id !== wrongGate);
    route.questGraph = route.questGraph.filter(node => node.questId !== wrongGate);
    route.storyPrerequisites = route.storyPrerequisites.filter(node => node.questId !== wrongGate);
    setPlan(route, { [item.id]: definitionFor(item.id, direct) }, item.id, [needsSource('pristine-skull'), needsSource('vordred-s-armor')]);
    setGuide(route, { location: 'Colossal Wares - More Skulls', npc: 'Grimskull & Noxus', map: '/join moreskulls',
      text: 'Mở Colossal Wares tại /join moreskulls sau khi làm It Takes Two to Tango của Grimskull hoặc Noxus. Khu vực dành cho Member và mở cho người chơi miễn phí từ một tuần trước đến hết sự kiện Friday the 13th. Hoàn thành SO MANY SKULLS để mở We Will Rebuild (1 Pristine Skull mỗi lượt) hoặc We Will Rebuild (Legend) (2 mỗi lượt).',
      preconditions: ['It Takes Two to Tango (Grimskull hoặc Noxus)'],
      sources: [source, link('more-skulls-location'), link('pristine-skull'), link('grimskull-noxus-quests'), link('vordred-s-armor')] });
  }
}

export function applyBatch015FarmRecovery(items, registry, recovery) {
  const pages = Object.fromEntries(Object.entries(recovery.snapshots).map(([id, proof]) => [id, readSnapshot(proof)]));
  const destinyUrls = new Set([...recovery.records.filter(record => record.shop === 'light-merge').map(record => record.url),
    ...['blade-of-destiny-2', 'mace-of-destiny', 'scythe-of-destiny'].map(link)]);
  const destiny = readFarmMergeOffers(pages['light-merge'].html, link('light-merge'), destinyUrls);
  if (recovery.records.length !== 20 || new Set(recovery.records.map(record => record.id)).size !== 20 ||
      destiny.size !== destinyUrls.size) throw new Error('Batch 015 source coverage mismatch');
  for (const record of recovery.records) {
    const item = items.find(entry => entry.id === record.id);
    const route = item?.acquisitionRoutes.find(entry => entry.id === 'wiki-location');
    if (!route) throw new Error('Batch 015 missing route: ' + record.id);
    const page = readSnapshot(record);
    verifyItem(item, record, page, recovery);
    if (route.method === 'Merge') {
      if (!page.locationLinks.some(entry => entry.url === link(record.shop)) ||
          !page.mergeRecipes.some(({ tree }) => tree && signature(tree.requirements) === signature(route.directMaterials)))
        throw new Error('Batch 015 direct merge evidence mismatch: ' + item.id);
      if (record.shop === 'light-merge') addDestinyRoute(item, route, destiny, pages);
      else applyMerge(item, route, record, recovery.snapshots, pages);
      item.fieldEvidence.materials = link(record.shop);
    } else if (item.id === 'awethur-s-accoutrements') {
      const source = link('gear-of-awe');
      if (route.method !== 'Shop' || route.purchase.amount !== 0 || route.purchase.currency !== 'ACs' ||
          page.price !== '0 AC' || !page.locationLinks.some(entry => entry.url === source))
        throw new Error('Batch 015 Gear of Awe evidence mismatch');
      route.ingredientApplicability = { directMaterials: 'not_applicable', questIngredients: 'not_applicable', source,
        reason: 'Rank and quest are access gates. The shop price is 0 AC.' };
      setGuide(route, { location: 'Gear of Awe - Museum', npc: 'Valencia', map: '/join museum',
        text: 'Hoàn thành Find the Runes!, đạt Rank 6 Blade of Awe, rồi gặp Valencia tại /join museum để nhận với giá 0 AC.',
        sources: [source, link('museum'), link('valencia-s-quests')],
        preconditions: ['Find the Runes!', 'Rank 6 Blade of Awe'] });
    } else if (item.id === 'bright-paragon-pet') {
      const source = link(record.shop);
      if (route.method !== 'Shop' || route.purchase.amount !== 2000 || route.purchase.currency !== 'ACs' ||
          page.price !== '2,000 AC' || !page.text.includes('Bright Paragon Pet\'s Quests for only the owner'))
        throw new Error('Batch 015 Bright Paragon Pet evidence mismatch');
      route.ingredientApplicability = { directMaterials: 'not_applicable', questIngredients: 'not_applicable', source: item.wikiUrl,
        reason: 'Historical 2,000 AC purchase. The pet opens quests after acquisition.' };
      setGuide(route, { location: 'Quibble Coinbiter’s Thirty-Third Shop', npc: 'Quibble', map: null,
        text: 'Pet đã Rare. Giá lịch sử là 2.000 AC tại shop Quibble. Sau khi sở hữu, chỉ chủ pet mở được ba quest của pet.',
        sources: [item.wikiUrl, source, link('bright-paragon-pet-s-quests')] });
    } else {
      applyCelestial(item, route, registry, pages['barnaby-s-quest']);
    }
  }
}
