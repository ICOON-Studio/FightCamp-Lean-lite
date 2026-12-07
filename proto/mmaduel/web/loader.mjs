// MMAWEB1 browser loader: the same content object as engine/v13/content13.mjs loadV13(), built from the two JSON files
// the browser fetches (the engine reads them with node:fs). No rule lives here: check_web.mjs proves the result equals loadV13().
export function buildContent(rulesJson, contentJson) {
  const cards = {}, basics = [];
  for (const c0 of contentJson.cards) {
    if (cards[c0.id]) throw new Error('duplicate id ' + c0.id);
    const c = { ...c0, ap: c0.cost_ap, sta: c0.cost_stamina, mom: c0.cost_momentum, ranges: c0.legal_ranges, zones: c0.zones || [] };
    cards[c.id] = c;
    if (c.basic && c.kind !== 'REACTION') basics.push(c.id);
  }
  if (cards.basic_cover) basics.push('basic_cover');
  const key = rulesJson.content.decks;
  if (!contentJson.decks[key]) throw new Error('no deck set ' + key);
  return { name: key, cards, basics, fighters: contentJson.fighters, decks: JSON.parse(JSON.stringify(contentJson.decks[key])), rules: { ...rulesJson.rules } };
}

// engineUrl: the folder that holds rules_v14.json (e.g. '../engine/').
export async function loadBrowser(engineUrl) {
  const get = (f) => fetch(engineUrl + f, { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(f + ' ' + r.status); return r.json(); });
  const rules = await get('rules_v14.json');   // S606: READCARD1's v14 - Reads come from the Study Him card
  const content = await get(rules.content.file);
  return { C: buildContent(rules, content), version: rules.rules_version };
}
